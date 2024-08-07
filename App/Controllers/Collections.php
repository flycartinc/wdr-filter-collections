<?php

namespace WFC\App\Controllers;

use WDR\Core\Controllers\Admin\Rules;
use WDR\Core\Helpers\Input;
use WDR\Core\Helpers\Util;
use WFC\App\Helpers\Common;
use WFC\App\Models\Collections as CollectionModel;
use WFC\App\Models\RuleCollections;

defined( 'ABSPATH' ) || exit;

class Collections {
	public static function getCollections() {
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

	public static function getCollection() {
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
}