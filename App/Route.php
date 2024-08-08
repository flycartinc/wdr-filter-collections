<?php

namespace WFC\App;

use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;
use WFC\App\Controllers\Collections;
use WFC\App\Controllers\Labels;
use WFC\App\Models\RuleCollections;

defined( 'ABSPATH' ) or exit;

class Route {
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
		}
		//TODO: remove this filter
		add_filter( 'wdr_addon_list', function ( $add_ons ) {
			if ( empty( $add_ons['wdr-filter-collections'] ) ) {
				$add_ons['wdr-filter-collections'] = [
					'name'         => 'Collection Filter',
					'label'        => 'Collection Filter',
					'author'       => 'Flycart',
					'version'      => '1.0.0',
					'description'  => 'Collection Filter',
					'icon_url'     => '',
					'addon_url'    => '',
					'download_url' => '',
					'plugin_file'  => 'wdr-filter-collections/wdr-filter-collections.php',
					'page_url'     => '{addon_page}',
					'settings_url' => '',
					'requires'     => [
						'wp'       => '',
						'wc'       => '',
						'wdr_core' => '',
						'wdr_pro'  => '',
					],
					'dependencies' => [],
					'is_pro'       => true,
					'is_external'  => true,
				];
			}

			return $add_ons;
		} );
		add_action( 'wdr_addons_page', function ( $addon ) {
			if ( $addon == 'wdr-filter-collections' ) {
				Util::renderTemplate( WFC_PLUGIN_PATH . 'App/Views/main.php' );
			}
		}, 10 );
		add_action( 'admin_enqueue_scripts', function () {

			if ( ! WC::hasAdminPrivilege() ) {
				return;
			}

			if ( ! isset( $_GET['addon'] ) || $_GET['addon'] != 'wdr-filter-collections' ) {
				return;
			}


			$suffix = '';
			wp_register_style( WFC_PLUGIN_SLUG . '-main-css', WFC_PLUGIN_URL . 'assets/admin/css/dist/style.css', array(), WFC_PLUGIN_VERSION, 'screen' );
			wp_enqueue_style( WFC_PLUGIN_SLUG . '-main-css' );
			wp_register_style( WFC_PLUGIN_SLUG . '-wfc-font', WFC_PLUGIN_URL . 'assets/admin/css/wfc_fonts' . $suffix . '.css', array(), WFC_PLUGIN_VERSION . '&t=' . time() );
			wp_enqueue_style( WFC_PLUGIN_SLUG . '-wfc-font' );

			$common_path = WFC_PLUGIN_PATH . 'assets/admin/js/dist';
			$js_files    = Util::getDirFileLists( $common_path );
			foreach ( $js_files as $file ) {
				$path         = str_replace( WFC_PLUGIN_PATH, '', $file );
				$js_file_name = str_replace( $common_path . '/', '', $file );

				if ( $js_file_name == 'main.bundle.js' ) {
					$js_name     = WFC_PLUGIN_SLUG . '-react-ui-' . substr( $js_file_name, 0, - 3 );
					$js_file_url = WFC_PLUGIN_URL . $path;
					wp_register_script( $js_name, $js_file_url, [], WFC_PLUGIN_VERSION . '&t=' . time() );
					wp_enqueue_script( $js_name );
				}
			}
		} );
		add_filter( 'wdr_filters', function ( $filters ) {
			if ( ! is_array( $filters ) || ! empty( $filters['collections'] ) ) {
				return $filters;
			}
			if ( ! empty( $filters ) && ! isset( $filters['collections'] ) ) {
				$filters['collections'] = [
					'label'       => __( 'Filter Collection', 'wdr-filter-collections' ),
					'description' => __( 'Collection of filters', 'wdr-filter-collections' ),
				];
				if ( Util::isPro() ) {
					$filters['collections']['handler'] = '\WFC\App\Filters\Collection';
				}
			}

			return $filters;
		} );

		add_action( 'wdr_after_rule_save', function ( $rule_id, $data ) {
			if ( empty( $rule_id ) ) {
				return;
			}
			if ( empty( $data['filters'] ) ) {
				return;
			}
			$filters = Util::jsonDecode( $data['filters'], true, false );
			RuleCollections::delete( [ 'rule_id' => (int) $rule_id ], [ '%d' ] );
			foreach ( $filters as $filter ) {
				if ( ! empty( $filter['type'] ) && $filter['type'] == 'collections' && ! empty( $filter['value'] ) ) {
					foreach ( $filter['value'] as $collection_id ) {
						if ( ! empty( $collection_id ) ) {
							RuleCollections::insert( [
								'rule_id'       => (int) $rule_id,
								'collection_id' => (int) $collection_id
							], [ '%d', '%d' ] );
						}
					}

				}
			}
		}, 10, 2 );
	}
}