<?php

namespace WFC\App\Models;

use WDR\Core\Models\Custom\BaseModel;

defined( 'ABSPATH' ) or exit;

class RuleCollections extends BaseModel {
	const TABLE_NAME = 'wfc_rule_collections';

	public static $fields = [
		'rule_id'       => '%d',
		'collection_id' => '%d',
	];

	public function create() {
		self::executeDatabaseQuery( "CREATE TABLE {table} (
		        `id` int(11) NOT NULL AUTO_INCREMENT,
                `rule_id` int(11) NOT NULL,
                `collection_id` int(100) NOT NULL,
    			UNIQUE KEY rule_collection_idx (`rule_id`, `collection_id`),
                PRIMARY KEY (`id`)
			) {charset_collate};" );
	}


	public static function isRuleHaveCollection( $collection_id ) {
		if ( empty( $collection_id ) ) {
			return false;
		}
		$where = [ self::db()->prepare( 'collection_id=%d', $collection_id ) ];
		$query = self::buildQuery( [ '*' ], self::getTableName(), '', $where );
		return self::fetchData( $query, 'multiple' );
	}
}