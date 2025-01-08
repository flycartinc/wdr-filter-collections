<?php

namespace WFC\App\Models;

use WDR\Core\Models\Custom\BaseModel;

defined( 'ABSPATH' ) or exit;

class Collections extends BaseModel {
	const TABLE_NAME = 'wfc_filter_collections';

	public static $fields = [
		'title'         => '%s',
		'type'          => '%s',
		'relation_type' => '%s',
		'filters'       => '%s',
		'created_by'    => '%d',
		'created_at'    => '%d',
		'modified_by'   => '%d',
		'modified_at'   => '%d',
	];

	public function create() {
		self::executeDatabaseQuery( "CREATE TABLE {table} (
		        `id` int(11) NOT NULL AUTO_INCREMENT,
                `title` varchar(255) NOT NULL,
                `type` varchar(100) NOT NULL,
     			`relation_type` varchar(100) NOT NULL,
                `filters` longtext NOT NULL,
                `created_by` int(11) DEFAULT NULL,
                `created_at`  int(11) UNSIGNED DEFAULT NULL,
                `modified_by` int(11) DEFAULT NULL,
                `modified_at`  int(11) UNSIGNED DEFAULT NULL,
                PRIMARY KEY (`id`)
			) {charset_collate};" );
	}

	public static function getById( $id ) {
		if ( $id <= 0 ) {
			return 0;
		}
		$where = [ self::db()->prepare( 'id=%d', $id ) ];
		$query = self::buildQuery( [ '*' ], self::getTableName(), '', $where );

		return self::fetchData( $query, 'single' );
	}

	public static function gets( $args = [] ) {
		$default = [
			'search'        => '',
			'limit'         => 5,
			'offset'        => 0,
			'order_by'      => 'id',
			'order_dir'     => 'desc',
			'search_fields' => [ 'title' ]
		];
		$args    = array_merge( $default, $args );
		extract( $args );
		$where = [];
		if ( ! empty( $search ) && is_string( $search ) ) {
			$where[] = self::buildSearchWhereQuery( $search, $search_fields );
		}
		$order = ! empty( $limit ) ? self::db()->prepare( " ORDER BY  $order_by $order_dir  LIMIT %d  OFFSET %d", [
			$limit,
			$offset
		] ) : '';
		$query = self::buildQuery( [ '*' ], self::getTableName(), '', $where, '', $order );

		return self::fetchData( $query, 'multiple' );
	}

	public static function getTotalCount( $args = [] ) {
		$default = [
			'search'        => '',
			'limit'         => 0,
			'search_fields' => [ 'title' ]
		];
		$args    = array_merge( $default, $args );
		extract( $args );
		$where = [];
		if ( ! empty( $search ) && is_string( $search ) ) {
			$where[] = self::buildSearchWhereQuery( $search, $search_fields );
		}
		$order = ! empty( $limit ) ? self::db()->prepare( "LIMIT %d  OFFSET %d", [
			$limit,
			$offset
		] ) : '';
		$query = self::buildQuery( [ 'COUNT(*) as total_count' ], self::getTableName(), '', $where, '', $order );

		return self::fetchData( $query, 'value' );
	}

	public static function deleteById( int  $id )
	{
		return self::db()->delete(self::getTableName(), ['id' => $id], '%d');
	}

}