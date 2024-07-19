<?php

namespace WFC\App\Controllers;

use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;
use WFC\App\Helpers\Common;

defined( 'ABSPATH' ) || exit;


class Labels {
	public static function getLocalData() {
		wp_send_json_success( [
			'ajax_url'     => admin_url( 'admin-ajax.php' ),
			'is_pro'       => Util::isPro(),
			'plugin_title' => WFC_PLUGIN_NAME,
			'version'      => WFC_PLUGIN_VERSION,
			'admin_url'    => admin_url( 'admin.php' ),
			'nonce'        => [
				'collection_list_nonce' => WC::createNonce( 'collection-list-nonce' ),
				'collection_edit_nonce' => WC::createNonce( 'collection-edit-nonce' ),
			],
		] );
	}

	public static function getLabels() {
		if ( ! Common::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		wp_send_json_success( [
			'common'          => [
				'no_rules_found' => __( 'Create a collection for filters. Get started now!', 'wdr-filter-collections' ),
			],
			'collection_list' => [
				'title_text'                => __( 'Collection name', 'wdr-filter-collections' ),
				'created_label'             => __( 'Created', 'wdr-filter-collections' ),
				'modified_label'            => __( 'Modified', 'wdr-filter-collections' ),
				'action_label'              => __( 'Action', 'wdr-filter-collections' ),
				'delete_collection_message' => __( 'Do you want to delete this collection?', 'wdr-filter-collections' ),
				'delete_ok'                 => __( 'Ok', 'wdr-filter-collections' ),
				'delete_cancel'             => __( 'Cancel', 'wdr-filter-collections' ),
			],
		] );
	}
}