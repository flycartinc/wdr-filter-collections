<?php

namespace WFC\App\Controllers;

use Valitron\Validator;
use WDR\Core\Controllers\Admin\Rules;
use WDR\Core\Helpers\Input;
use WDR\Core\Helpers\Module;
use WDR\Core\Helpers\Util;
use WDR\Core\Models\WP\User;
use WFC\App\Helpers\Common;
use WFC\App\Models\Collections as CollectionModel;
use WFC\App\Models\RuleCollections;

defined( 'ABSPATH' ) || exit;

class Collections {
	public static function gets() {
		if ( ! Common::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'woo-discount-rules' ) ] );
		}

		$shorting_field = (string) Input::get( 'sorting_field', '' );
		$shorting_field = explode( '_', $shorting_field );
		$order_by       = isset( $shorting_field[0] ) && in_array( $shorting_field[0], [
			'id',
			'title',
		] ) ? $shorting_field[0] : 'id';
		$order_dir      = isset( $shorting_field[1] ) && in_array( $shorting_field[1], [
			'asc',
			'desc'
		] ) ? $shorting_field[1] : 'asc';
		$limit          = (int) Input::get( 'limit', 5 );
		$search         = (string) Input::get( 'search', '' );
		$args           = [
			'search'    => $search,
			'limit'     => $limit,
			'offset'    => (int) Input::get( 'offset', 0 ),
			'order_by'  => $order_by,
			'order_dir' => $order_dir
		];

		$collections      = CollectionModel::gets( $args );
		$collection_count = (int) CollectionModel::getTotalCount( [ 'search' => $search ] );
		wp_send_json_success( [ 'items' => $collections, 'total_count' => $collection_count, 'limit' => $limit ] );
	}

	public static function get() {
		if ( ! Common::isSecurityValid( 'collection-edit-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'woo-discount-rules' ) ] );
		}
		$id            = (int) Input::get( 'id', 0 );
		$filter_fields = Rules::getFields();

		if ( isset( $filter_fields['all_products'] ) ) {
			unset( $filter_fields['all_products'] );
		}
		if ( isset( $filter_fields['collections'] ) ) {
			unset( $filter_fields['collections'] );
		}
		if ( empty( $id ) ) {
			wp_send_json_success( [ 'filter_fields' => $filter_fields ] );
		}
		$response = CollectionModel::getById( $id );
		if ( ! empty( $response ) ) {
			$response['filters'] = ! empty( $response['filters'] ) ? Rules::addLabel( Util::jsonDecode( $response['filters'], true, false ), 'filters' ) : null;
		}
		$response['filter_fields'] = $filter_fields;
		wp_send_json_success( $response );
	}

	public static function bulkDelete() {
		if ( ! Common::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'woo-discount-rules' ) ] );
		}
		$collection_ids = (string) Input::get( 'ids' );
		$collection_ids = explode( ',', $collection_ids );
		$collection_ids = apply_filters( 'wdr_before_rule_action', $collection_ids );
		if ( empty( $collection_ids ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'woo-discount-rules' ) ] );
		}
		$delete_failed_collection = [];
		$rule_assigned_list       = [];
		foreach ( $collection_ids as $collection_id ) {
			$collection = CollectionModel::getById( $collection_id );
			if ( empty( $collection ) ) {
				continue;
			}
			// Don't delete collection if it assigned in rules.
			if ( RuleCollections::isRuleHaveCollection( $collection_id ) ) {
				$rule_assigned_list[] = ! empty( $collection->title ) ? __( $collection->title, 'woo-discount-rules' ) : '';
				continue;
			}
			if ( ! CollectionModel::deleteById( $collection_id ) ) {
				$delete_failed_collection[] = ! empty( $collection->title ) ? __( $collection->title, 'woo-discount-rules' ) : '';
			}
		}
		if ( ! empty( $delete_failed_collection ) ) {
			wp_send_json_error( [ 'message' => sprintf( __( 'Following collection delete failed: %s', 'woo-discount-rules' ), implode( ', ', $delete_failed_collection ) ) ] );
		}
		if ( ! empty( $rule_assigned_list ) ) {
			wp_send_json_error( [ 'message' => sprintf( __( 'Following collection used in rules: %s', 'woo-discount-rules' ), implode( ', ', $rule_assigned_list ) ) ] );
		}
		wp_send_json_success( [ 'message' => __( 'Collections deleted successfully', 'woo-discount-rules' ) ] );
	}

	public static function save() {
		if ( ! Common::isSecurityValid( 'collection-save-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'woo-discount-rules' ) ] );
		}
		$filters = Rules::removeLabel( Util::jsonDecode( Input::get( 'filters', null ) ), 'filters' );
		if ( ! empty( $filters ) ) {
			$filters = Rules::getFilterVariations( $filters );
		}
		$relation_type = Input::get( 'relation_type', 'and' );
		$data          = [
			'title'         => wp_unslash( apply_filters( 'title_save_pre', wp_slash( $_POST['title'] ) ) ),
			'filters'       => ! empty( $filters ) ? json_encode( $filters ) : null,
			'type'          => 'filter',
			'relation_type' => in_array( $relation_type, [ 'and', 'or' ] ) ? $relation_type : 'and'
		];
		$validator     = new Validator( $data );
		$validator->labels( [
			'title'         => __( 'This field', 'wp-loyalty-rules' ),
			'filters'       => __( 'Filters', 'wp-loyalty-rules' ),
			'type'          => __( 'Type', 'wp-loyalty-rules' ),
			'relation_type' => __( 'This field', 'wp-loyalty-rules' ),
		] );
		if ( ! $validator->validate() ) {
			$field_errors = $validator->errors();
			$field_errors = array_map( function ( $errors ) {
				return current( $errors );
			}, $field_errors );
			wp_send_json_error( [
				'message'     => __( 'Basic validation failed', 'woo-discount-rules' ),
				'field_error' => $field_errors
			] );
		}
		$id                = (int) Input::get( 'id', 0 );
		$current_user      = (int) User::getCurrentId();
		$current_timestamp = (int) current_time( 'timestamp', true );
		$data              = apply_filters( 'wdr_before_rule_save', $data, $id );
		if ( empty( $rule_id ) ) {
			$post_data['created_by'] = $current_user;
			$post_data['created_at'] = $current_timestamp;
			$rule_id                 = CollectionModel::insert( $post_data );
			if ( $rule_id > 0 ) {
				$data['id']      = $rule_id;
				$data['message'] = __( 'Collection saved successfully!', 'woo-discount-rules' );;
				wp_send_json_success( $data );
			}
		} else {
			$post_data['modified_by'] = $current_user;
			$post_data['modified_at'] = $current_timestamp;
			$result                   = CollectionModel::update( $post_data, [ 'id' => $id ] );
			if ( $result ) {
				$data['message'] = __( 'Collection saved successfully!', 'woo-discount-rules' );;
				wp_send_json_success( $data );
			}
		}
		wp_send_json_error( [ 'message' => __( 'Collection save failed', 'woo-discount-rules' ) ] );
	}

	public static function fetch() {
		if ( ! Common::isSecurityValid( 'collection-edit-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'woo-discount-rules' ) ] );
		}
		$module              = (string) Input::get( 'module', '' );
		$key                 = (string) Input::get( 'key', '' );
		$args                = (array) Input::get( 'args', [] );
		$args['api_request'] = true;
		$args['key']         = $key;

		$handler = Module::getHandler( $module, $key );

		if ( Util::isMethodExists( $handler, 'fetch' ) ) {
			wp_send_json_success( $handler->fetch( $args ) );
		}
		wp_send_json_error( [ 'message' => __( 'Invalid request.', 'woo-discount-rules' ) ] );
	}

	public static function validateFilter() {
		if ( ! Common::isSecurityValid( 'collection-edit-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'woo-discount-rules' ) ] );
		}
		$filter = Rules::removeSingleLabel( Util::jsonDecode( Input::get( 'filters', null ) ), 'filters' );
		if ( empty( $filter['type'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Invalid rule type', 'woo-discount-rules' ) ] );
		}
		$errors = Rules::validateSingleFields( $filter );
		if ( empty( $errors ) ) {
			wp_send_json_success();
		}
		wp_send_json_error( [
			'field_error' => $errors,
			'message'     => __( 'Basic validation failed', 'woo-discount-rules' )
		] );
	}
}