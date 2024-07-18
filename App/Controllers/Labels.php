<?php

namespace WFC\App\Controllers;

use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;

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
		if ( ! WC::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		wp_send_json_success( [
			'filters' => [
				'title' => __( 'Filters', 'wdr-filter-collections' ),
			]
		] );
	}
}