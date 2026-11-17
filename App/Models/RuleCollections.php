<?php

namespace WFC\App\Models;

use WDR\Core\Models\Custom\BaseModel;

defined( 'ABSPATH' ) || exit;

/** Which rule uses which collection: blocks deleting a used collection and lists its rules (concepts 6, 7, 11). */
class RuleCollections extends BaseModel {
	const TABLE_NAME = 'wfc_rule_collections';

	/** dbDelta format; `collection_id` indexed for "which rules use collection X". */
	public function create() {
		self::executeDatabaseQuery( "CREATE TABLE {table} (
id int(11) unsigned NOT NULL AUTO_INCREMENT,
rule_id int(11) unsigned NOT NULL,
collection_id int(11) unsigned NOT NULL,
PRIMARY KEY  (id),
UNIQUE KEY rule_collection (rule_id,collection_id),
KEY collection_id (collection_id)
) {charset_collate};" );
	}
}
