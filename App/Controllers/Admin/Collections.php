<?php

namespace WFC\App\Controllers\Admin;

use WDR\Core\Controllers\Admin\Labels;
use WDR\Core\Controllers\Admin\Rules;
use WDR\Core\Helpers\Input;
use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;
use WDR\Core\Models\WP\User;
use WFC\App\Filters\Collection;
use WFC\App\Models\Collections as Model;

defined( 'ABSPATH' ) || exit;

/**
 * The add-on page's AJAX (all `wp_ajax_wfc_*`, admin + the page's nonce): list, one collection, save, delete, one filter's check.
 * Filters are Discount Rules' own: their fields, labels and validation come from Core (Rules::getFields / addLabel /
 * removeLabel / validateSingleFields), so a new Core filter type works here too.
 */
class Collections {
	private static function guard(): void {
		if ( ! WC::hasAdminPrivilege() || ! WC::verifyNonce( (string) Input::get( 'wfc_nonce', '' ), Page::NONCE ) ) {
			wp_send_json_error( [ 'message' => __( 'Security check failed. Reload the page and try again.', 'wdr-filter-collections' ) ], 403 );
		}
	}

	/** @hooked wp_ajax_wfc_collections */
	public static function list(): void {
		self::guard();
		$search = (string) Input::get( 'search', '' );
		$limit  = min( 100, max( 1, (int) Input::get( 'limit', 10 ) ) );
		$items  = array_map( function ( $row ) {
			return [
				'id'       => $row['id'],
				'title'    => $row['title'],
				'filters'  => count( $row['filters'] ),
				'created'  => self::byOn( $row['created_by'], $row['created_at'] ),
				'modified' => self::byOn( $row['modified_by'], $row['modified_at'] ),
			];
		}, Model::page( $search, (string) Input::get( 'order_by', 'id' ), (string) Input::get( 'order', 'desc' ), $limit, (int) Input::get( 'offset', 0 ) ) );

		wp_send_json_success( [ 'items' => $items, 'total' => Model::count( $search ), 'limit' => $limit ] );
	}

	/** @hooked wp_ajax_wfc_collection — id 0: a new one (only the filter catalogue). */
	public static function get(): void {
		self::guard();
		$data = [ 'filter_fields' => self::filterFields(), 'filter_options' => self::filterOptions() ];
		$id   = (int) Input::get( 'id', 0 );
		if ( $id > 0 ) {
			$collection = Model::find( $id );
			if ( ! $collection ) {
				wp_send_json_error( [ 'message' => __( 'Collection not found.', 'wdr-filter-collections' ) ], 404 );
			}
			$collection['filters'] = Rules::addLabel( $collection['filters'], 'filters' );
			$data                 += [ 'collection' => $collection, 'used_by' => Model::usedBy( $id ) ];
		}
		wp_send_json_success( $data );
	}

	/** @hooked wp_ajax_wfc_collection_save */
	public static function save(): void {
		self::guard();
		$id      = (int) Input::get( 'id', 0 );
		// raw first, so HTML in it can be refused (v2 did) instead of silently stripped; stored sanitized
		$title   = trim( wp_unslash( (string) Input::get( 'title', '', 'post', false ) ) );
		$filters = Util::jsonDecode( (string) Input::get( 'filters', '[]', 'post', false ) );
		$data    = [
			'title'         => $title,
			'relation_type' => Input::get( 'relation_type', 'and' ) === 'or' ? 'or' : 'and',
			'filters'       => is_array( $filters ) ? array_values( Rules::removeLabel( $filters, 'filters' ) ) : [],
		];
		$errors = self::validate( $data );
		if ( $id > 0 && ! Model::find( $id ) ) {
			$errors['id'] = __( 'Collection not found.', 'wdr-filter-collections' );
		}
		if ( ! empty( $errors ) ) {
			wp_send_json_error( [ 'message' => __( 'Please correct the highlighted fields.', 'wdr-filter-collections' ), 'field_error' => $errors ] );
		}
		$data['title']   = sanitize_text_field( $data['title'] );
		$data['filters'] = Rules::getFilterVariations( $data['filters'] );
		$data            = (array) apply_filters( 'wfc_before_collection_save', $data, $id );
		$saved           = Model::save( $id, $data + [ 'user' => (int) User::getCurrentId(), 'time' => (int) current_time( 'timestamp', true ) ] );
		if ( ! $saved ) {
			wp_send_json_error( [ 'message' => __( 'The collection could not be saved.', 'wdr-filter-collections' ) ] );
		}
		do_action( 'wfc_after_collection_save', $saved, $data, $id );

		wp_send_json_success( [ 'id' => $saved, 'message' => __( 'Collection saved.', 'wdr-filter-collections' ) ] );
	}

	/** @hooked wp_ajax_wfc_collection_delete — one id or many (`ids` "1,2,3"); a collection a rule uses stays, with that rule list. */
	public static function delete(): void {
		self::guard();
		$ids     = array_filter( array_map( 'intval', explode( ',', (string) Input::get( 'ids', '' ) ) ) );
		$deleted = [];
		$refused = [];
		foreach ( array_unique( $ids ) as $id ) {
			$collection = Model::find( $id );
			if ( ! $collection ) {
				continue;
			}
			$used_by = Model::usedBy( $id );
			if ( ! empty( $used_by ) ) {
				$refused[] = [ 'id' => $id, 'title' => $collection['title'], 'used_by' => $used_by ];
			} elseif ( Model::remove( $id ) ) {
				$deleted[] = $id;
			}
		}
		wp_send_json_success( [ 'deleted' => $deleted, 'refused' => $refused ] );
	}

	/** @hooked wp_ajax_wfc_filter_validate — one filter row from the drawer, before it joins the collection. */
	public static function validateFilter(): void {
		self::guard();
		$filter = Util::jsonDecode( (string) Input::get( 'filter', '{}', 'post', false ) );
		$errors = is_array( $filter ) ? self::filterErrors( Rules::removeSingleLabel( $filter, 'filters' ) ) : [ 'type' => __( 'Invalid filter.', 'wdr-filter-collections' ) ];
		empty( $errors ) ? wp_send_json_success() : wp_send_json_error( [ 'field_error' => $errors ] );
	}

	/** Title: required, plain text, at most 255; at least one filter, each valid and of a type allowed in a collection. */
	public static function validate( array $data ): array {
		$errors = [];
		if ( $data['title'] === '' ) {
			$errors['title'] = __( 'The title is required.', 'wdr-filter-collections' );
		} elseif ( wp_strip_all_tags( $data['title'] ) !== $data['title'] ) {
			$errors['title'] = __( 'The title must be plain text (no HTML).', 'wdr-filter-collections' );
		} elseif ( mb_strlen( $data['title'] ) > 255 ) {
			$errors['title'] = __( 'The title can have at most 255 characters.', 'wdr-filter-collections' );
		}
		if ( empty( $data['filters'] ) ) {
			$errors['filters'] = __( 'Add at least one filter.', 'wdr-filter-collections' );
		}
		foreach ( $data['filters'] as $i => $filter ) {
			foreach ( self::filterErrors( (array) $filter ) as $field => $message ) {
				$errors[ "filters.$i.$field" ] = $message;
			}
		}

		return $errors;
	}

	private static function filterErrors( array $filter ): array {
		$type = (string) ( $filter['type'] ?? '' );
		if ( $type === '' || in_array( $type, Collection::NOT_INSIDE, true ) || ! array_key_exists( $type, self::filterFields() ) ) {
			return [ 'type' => __( 'This filter type cannot be used in a collection.', 'wdr-filter-collections' ) ];
		}

		return (array) Rules::validateSingleFields( $filter, 'filters' );
	}

	/** Core's filter field definitions, without the types a collection cannot hold. */
	public static function filterFields(): array {
		return array_diff_key( Rules::getFields( 'filters' ), array_flip( Collection::NOT_INSIDE ) );
	}

	private static function filterOptions(): array {
		return array_values( array_filter( Labels::getFilterTypeFormat(), function ( $option ) {
			return ! in_array( $option['value'] ?? '', Collection::NOT_INSIDE, true );
		} ) );
	}

	/** "By: <name>, On: <date>" parts (as v2's list showed); empty when never set. */
	private static function byOn( $user_id, $time ): array {
		$user = $user_id ? get_userdata( (int) $user_id ) : false;

		return [
			'by' => $user ? $user->display_name : '',
			'on' => $time ? wp_date( get_option( 'date_format' ) . ' ' . get_option( 'time_format' ), (int) $time ) : '',
		];
	}
}
