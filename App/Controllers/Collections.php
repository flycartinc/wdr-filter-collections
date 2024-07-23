<?php

namespace WFC\App\Controllers;

use WDR\Core\Helpers\Input;
use WFC\App\Helpers\Common;
use WFC\App\Models\Collections as CollectionModel;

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
		$collection_count = CollectionModel::getTotalCount( [ 'search' => $search ] );
		wp_send_json_success( [ 'items' => $collections, 'total_count' => $collection_count, 'limit' => $limit ] );
	}
}