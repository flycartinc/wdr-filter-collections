<?php

namespace WFC\App;

use WDR\Core\Helpers\Util;
use WFC\App\Controllers\Addon;
use WFC\App\Controllers\Admin\Collections;
use WFC\App\Controllers\Labels;

defined( 'ABSPATH' ) or exit;

class Route {
	/**
	 * Initializes the plugin.
	 * @return void
	 */
	public static function init() {
		if ( is_admin() ) {
			if ( wp_doing_ajax() ) {
				add_action( 'wp_ajax_wfc_local_data', [ Labels::class, 'getLocalData' ] );
				add_action( 'wp_ajax_wfc_get_labels', [ Labels::class, 'getLabels' ] );
				add_action( 'wp_ajax_wfc_collection_save', [ Collections::class, 'save' ] );
				add_action( 'wp_ajax_wfc_get_collections', [ Collections::class, 'gets' ] );
				add_action( 'wp_ajax_wfc_bulk_delete_collections', [ Collections::class, 'bulkDelete' ] );

				add_action( 'wp_ajax_wfc_get_collection', [ Collections::class, 'get' ] );
				add_action( 'wp_ajax_wfc_ajax_fetch', [ Collections::class, 'fetch' ] );
				add_action( 'wp_ajax_wfc_filter_validate', [ Collections::class, 'validateFilter' ] );
			}
			add_action( 'admin_enqueue_scripts', [ Collections::class, 'addAdminScripts' ] );
			add_action( 'wdr_after_rule_duplicate', [ Collections::class, 'updateRuleCollection' ], 10, 2 );
			add_action( 'wdr_after_rule_save', [ Collections::class, 'updateRuleCollection' ], 10, 2 );
			add_action( 'wdr_before_rule_action', [ Collections::class, 'removeRuleCollection' ], 10, 2 );
			
			add_action( 'wdr_addons_page', [ Collections::class, 'getAddonPage' ] );
		}
		add_filter( 'wdr_addon_list', [ Addon::class, 'addAddonList' ] );
		add_filter( 'wdr_filters', [ Addon::class, 'addFilter' ] );
	}
}