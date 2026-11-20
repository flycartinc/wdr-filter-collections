<?php

namespace WFC\App\Models;

use WDR\Core\Models\Custom\AdminRule;
use WDR\Core\Models\Custom\BaseModel;

defined( 'ABSPATH' ) || exit;

/**
 * A collection: title, Match All / Any (`relation_type` and / or) and its product filters (JSON list, Core's filter shapes).
 * Reads are cached for the request — the storefront checks the same collections for every product.
 */
class Collections extends BaseModel {
	const TABLE_NAME = 'wfc_filter_collections';
	const SORTABLE = [ 'id', 'title', 'created_at', 'modified_at' ];

	/** @var array<int, array|null> */
	private static $cache = [];

	/** dbDelta format: one column a line, two spaces after PRIMARY KEY, KEY not INDEX. */
	public function create() {
		self::executeDatabaseQuery( "CREATE TABLE {table} (
id int(11) unsigned NOT NULL AUTO_INCREMENT,
title varchar(255) NOT NULL,
type varchar(20) NOT NULL DEFAULT 'filter',
relation_type varchar(10) NOT NULL DEFAULT 'and',
filters longtext NOT NULL,
created_by int(11) unsigned DEFAULT NULL,
created_at int(11) unsigned DEFAULT NULL,
modified_by int(11) unsigned DEFAULT NULL,
modified_at int(11) unsigned DEFAULT NULL,
PRIMARY KEY  (id)
) {charset_collate};" );
	}

	/** One collection with its filters decoded, or null. */
	public static function find( int $id ): ?array {
		if ( $id <= 0 ) {
			return null;
		}
		if ( ! array_key_exists( $id, self::$cache ) ) {
			$row                 = self::getRow( 'SELECT * FROM {table} WHERE id = %d', [ $id ], ARRAY_A );
			self::$cache[ $id ] = $row ? self::decode( $row ) : null;
		}

		return self::$cache[ $id ];
	}

	/** Page of the list: search in title (or `#id`), sort by a whitelisted column. */
	public static function page( string $search, string $order_by, string $order, int $limit, int $offset ): array {
		[ $where, $values ] = self::searchWhere( $search );
		$order_by = in_array( $order_by, self::SORTABLE, true ) ? $order_by : 'id';
		$order    = strtolower( $order ) === 'asc' ? 'ASC' : 'DESC';
		$rows     = self::getResults( "SELECT * FROM {table} $where ORDER BY $order_by $order LIMIT %d OFFSET %d",
			array_merge( $values, [ max( 1, $limit ), max( 0, $offset ) ] ), ARRAY_A );

		return array_map( [ __CLASS__, 'decode' ], (array) $rows );
	}

	public static function count( string $search ): int {
		[ $where, $values ] = self::searchWhere( $search );

		return (int) self::getVar( "SELECT COUNT(*) FROM {table} $where", $values );
	}

	/** Saves and returns the id (0 on failure). */
	public static function save( int $id, array $data ): int {
		$row = [
			'title'         => $data['title'],
			'type'          => 'filter',
			'relation_type' => $data['relation_type'],
			'filters'       => wp_json_encode( array_values( $data['filters'] ) ),
		];
		if ( $id > 0 ) {
			$row['modified_by'] = $data['user'];
			$row['modified_at'] = $data['time'];
			$ok                 = self::update( $row, [ 'id' => $id ], [ '%s', '%s', '%s', '%s', '%d', '%d' ], [ '%d' ] ) !== false;
		} else {
			$row['created_by']  = $row['modified_by'] = $data['user'];
			$row['created_at']  = $row['modified_at'] = $data['time'];
			$id                 = (int) self::insert( $row, [ '%s', '%s', '%s', '%s', '%d', '%d', '%d', '%d' ] );
			$ok                 = $id > 0;
		}
		unset( self::$cache[ $id ] );
		if ( $ok ) {
			self::reseedRules( $id );
		}

		return $ok ? $id : 0;
	}

	public static function remove( int $id ): bool {
		unset( self::$cache[ $id ] );
		$removed = (bool) self::deleteById( $id );
		if ( $removed ) {
			self::reseedRules( $id );
		}

		return $removed;
	}

	/**
	 * A collection's members changed without any product or rule save: every rule using it is saved again for Discount Rules —
	 * its sale page index rows are seeded again (Core's `wdr_rule_saved`, docs/v3/sale-page-plan.md S8, P4).
	 */
	public static function reseedRules( int $id ): void {
		foreach ( self::usedBy( $id ) as $rule ) {
			// phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- Discount Rules' own hook (wdr_ prefix)
			do_action( 'wdr_rule_saved', $rule['id'] );
		}
	}

	/**
	 * Rules (not in trash) that use the collection — its Collections filter or its Buy X Get Y - Collections ranges — read from the
	 * rules table when asked (no link table to keep in step with saves, imports, migration, trash and restore).
	 *
	 * @return array<int, array{id:int, title:string}>
	 */
	public static function usedBy( int $id ): array {
		$rules = AdminRule::getResults( "SELECT id, title, filters, discount_data FROM {table} WHERE status != %s AND (filters LIKE %s OR discount_data LIKE %s) ORDER BY id",
			[ 'trash', '%"collections"%', '%bxgy_collection%' ], ARRAY_A );
		$using = [];
		foreach ( (array) $rules as $rule ) {
			if ( in_array( $id, self::idsInRule( $rule ), true ) ) {
				$using[] = [ 'id' => (int) $rule['id'], 'title' => (string) $rule['title'] ];
			}
		}

		return $using;
	}

	/** Collection ids a rule row names: its `collections` filters and its `bxgy_collection` ranges. */
	public static function idsInRule( array $rule ): array {
		$ids = [];
		foreach ( (array) json_decode( (string) ( $rule['filters'] ?? '' ), true ) as $filter ) {
			if ( ( $filter['type'] ?? '' ) === 'collections' ) {
				$ids = array_merge( $ids, (array) ( $filter['value'] ?? [] ) );
			}
		}
		$discount = (array) json_decode( (string) ( $rule['discount_data'] ?? '' ), true );
		if ( ( $discount['type'] ?? '' ) === 'bxgy_collection' ) {
			foreach ( (array) ( $discount['ranges'] ?? [] ) as $range ) {
				$ids = array_merge( $ids, (array) ( $range['collections'] ?? [] ) );
			}
		}

		return array_values( array_unique( array_map( 'intval', $ids ) ) );
	}

	private static function decode( array $row ): array {
		$row['id']      = (int) $row['id'];
		$row['filters'] = (array) json_decode( (string) $row['filters'], true );

		return $row;
	}

	/** `#12` finds id 12; anything else a title search. */
	private static function searchWhere( string $search ): array {
		$search = trim( $search );
		if ( $search === '' ) {
			return [ '', [] ];
		}
		if ( preg_match( '/^#?(\d+)$/', $search, $m ) ) {
			return [ 'WHERE id = %d OR title LIKE %s', [ (int) $m[1], '%' . self::db()->esc_like( $search ) . '%' ] ];
		}

		return [ 'WHERE title LIKE %s', [ '%' . self::db()->esc_like( $search ) . '%' ] ];
	}
}
