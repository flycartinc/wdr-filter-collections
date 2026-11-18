<?php

namespace WFC\App\Filters;

use WDR\Core\Controllers\Admin\Rules;
use WDR\Core\Helpers\Module;
use WDR\Core\Modules\Filters\BaseFilter;
use WFC\App\Models\Collections;

defined( 'ABSPATH' ) || exit;

/**
 * The rule filter "Collections" (`collections`): a product passes when it matches ANY selected collection; a collection matches by
 * its Match All (and) / Match Any (or) over its own filters, each checked by Discount Rules' own filter handler with its own
 * In list / Not in list. A collection id that no longer exists matches nothing (v2 kept a copy in the rule; v3 reads it live —
 * docs/v3/collections-addon.md § v2 baseline facts, concept 10).
 */
class Collection extends BaseFilter {
	/** Never inside a collection: a collection of collections would loop, and All products makes the group pointless. */
	const NOT_INSIDE = [ 'collections', 'all_products' ];

	public static function getFields( array $data = [] ): array {
		return [
			'type'   => [
				'label'     => __( 'Type', 'wdr-filter-collections' ),
				'required'  => true,
				'default'   => 'collections',
				'is_hidden' => true,
			],
			'method' => [
				'type'        => 'select',
				'label'       => __( 'Should be', 'wdr-filter-collections' ),
				'required'    => true,
				'default'     => 'in_list',
				'options'     => Rules::getFieldOptions( 'method_options' ),
				'extra_class' => 'wdr-rbbt-col-span-3',
			],
			'value'  => [
				'type'           => 'select',
				'label'          => __( 'Collections', 'wdr-filter-collections' ),
				'placeholder'    => __( 'Search collections', 'wdr-filter-collections' ),
				'is_searchable'  => true,
				'required'       => true,
				'is_not_empty'   => true,
				'is_multiple'    => true,
				'search_method'  => 'collections',
				'sub_validation' => [ 'required' => true, 'integer' => true ],
				'default'        => [],
				'extra_class'    => 'wdr-rbbt-col-span-9',
			],
		];
	}

	public function check( array $data, \WC_Product $product, array $args = [] ): bool {
		if ( empty( $data['method'] ) || empty( $data['value'] ) || ! is_array( $data['value'] ) ) {
			return false;
		}
		$matched = false;
		foreach ( $data['value'] as $id ) {
			if ( self::matches( Collections::find( (int) $id ), $product, $args ) ) {
				$matched = true;
				break;
			}
		}

		return (bool) apply_filters( 'wfc_collections_filter_is_passed', $data['method'] === 'in_list' ? $matched : ! $matched, $data, $product );
	}

	/** One collection against the product: Match All needs every filter, Match Any one. An empty or missing collection: no. */
	public static function matches( ?array $collection, \WC_Product $product, array $args = [] ): bool {
		$filters = array_filter( (array) ( $collection['filters'] ?? [] ), function ( $filter ) {
			return ! empty( $filter['type'] ) && ! in_array( $filter['type'], self::NOT_INSIDE, true );
		} );
		if ( empty( $filters ) ) {
			return false;
		}
		$any = ( $collection['relation_type'] ?? 'and' ) === 'or';
		foreach ( $filters as $filter ) {
			$handler = Module::getHandler( 'filters', $filter['type'] );
			$passed  = $handler && $handler->check( $filter, $product, $args );
			if ( $any && $passed ) {
				return true;
			}
			if ( ! $any && ! $passed ) {
				return false;
			}
		}

		return ! $any;
	}

	/** Search for the rule editor: by title or `#id`; only the search term is taken from the request. */
	public function fetch( array $args ): array {
		// Core's wdr_ajax_fetch hands the request's args on still slashed: unslashed here, so "Men's" finds Men's
		$search = is_string( $args['search'] ?? null ) ? wp_unslash( $args['search'] ) : '';

		return array_map( [ __CLASS__, 'option' ], Collections::page( $search, 'title', 'asc', 20, 0 ) );
	}

	/** Shown as "#id title" (as v2 did). */
	public static function option( array $collection ): array {
		return [ 'label' => '#' . $collection['id'] . ' ' . $collection['title'], 'value' => (string) $collection['id'] ];
	}

	/** Stored ids → the editor's "#id title" options; a collection that is gone is left out (this filter and Buy X Get Y – Collections). */
	public static function options( array $ids ): array {
		return array_values( array_filter( array_map( function ( $id ) {
			$collection = Collections::find( (int) $id );

			return $collection ? self::option( $collection ) : null;
		}, $ids ) ) );
	}

	/** The editor's options (or bare ids) → the ids stored. */
	public static function ids( array $values ): array {
		return array_values( array_filter( array_map( function ( $option ) {
			return is_array( $option ) ? ( $option['value'] ?? null ) : $option;
		}, $values ) ) );
	}

	public function addLabel( array $data ): array {
		if ( ! empty( $data['value'] ) && is_array( $data['value'] ) ) {
			$data['value'] = self::options( $data['value'] );
		}

		return $data;
	}

	public function removeLabel( array $data ): array {
		if ( isset( $data['value'] ) && is_array( $data['value'] ) ) {
			$data['value'] = self::ids( $data['value'] );
		}

		return $data;
	}

	public function validate( array $data, string $key ): bool {
		return (bool) apply_filters( 'wfc_collections_filter_validate', $this->validateFields( $data, self::getFields(), $key ), $data );
	}
}
