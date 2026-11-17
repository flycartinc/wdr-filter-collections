<?php

namespace WFC\App\Models;

use WDR\Core\Models\Custom\BaseModel;

defined( 'ABSPATH' ) || exit;

/** A collection: title, Match All / Any (`relation_type` and / or) and its product filters (JSON list, Core's filter shapes). */
class Collections extends BaseModel {
	const TABLE_NAME = 'wfc_filter_collections';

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
}
