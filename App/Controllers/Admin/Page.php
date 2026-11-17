<?php

namespace WFC\App\Controllers\Admin;

use WDR\Core\Helpers\Input;
use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;
use WFC\App\Setup;

defined( 'ABSPATH' ) || exit;

/**
 * The add-on's card in Discount Rules → Add-ons and its own page (`admin.php?page=woo-discount-rules-addons&addon=…`), where the
 * React app (collection-admin-ui) mounts. Everything the app needs at start comes inline (`wfcLocalData`): no extra request.
 */
class Page {
	const NONCE = 'wfc-collections';

	public static function addonEntry( array $addons ): array {
		$addons[ Setup::ADDON_SLUG ] = [
			'name'        => __( 'Collections', 'wdr-filter-collections' ),
			'label'       => __( 'Collections', 'wdr-filter-collections' ),
			'author'      => 'Flycart',
			'version'     => WFC_PLUGIN_VERSION,
			'description' => __( 'Group products once (products, categories, tags, attributes, SKU, on sale) and use the group in many rules: the Collections filter and Buy X Get Y - Collections.', 'wdr-filter-collections' ),
			'plugin_file' => plugin_basename( WFC_PLUGIN_FILE ),
			'page_url'    => '{addon_page}',
			'is_pro'      => true,
			'is_external' => true,
		];

		return $addons;
	}

	private static function isOwnPage(): bool {
		return Input::get( 'page', '', 'query' ) === WDR_PLUGIN_SLUG . '-addons' && Input::get( 'addon', '', 'query' ) === Setup::ADDON_SLUG;
	}

	/** @hooked wdr_addons_page */
	public static function render( $addon ): void {
		if ( $addon === Setup::ADDON_SLUG && WC::hasAdminPrivilege() ) {
			echo '<div id="wfc-app"></div>';
		}
	}

	/** @hooked admin_enqueue_scripts */
	public static function enqueue(): void {
		if ( ! self::isOwnPage() || ! WC::hasAdminPrivilege() ) {
			return;
		}
		$js  = 'assets/admin/js/dist/main.bundle.js';
		$css = 'assets/admin/css/dist/style.css';
		if ( ! file_exists( WFC_PLUGIN_PATH . $js ) ) {
			return;
		}
		// Discount Rules' own icon font (the app uses its `wdr wdrf-*` icons, as admin-ui does)
		wp_enqueue_style( 'wfc-wdr-font', WDR_PLUGIN_URL . 'assets/Admin/Css/wdr-fonts.css', [], WDR_PLUGIN_VERSION );
		// the build's own time in the version: a rebuild reaches the browser, an unchanged one stays cached
		wp_enqueue_style( 'wfc-admin', WFC_PLUGIN_URL . $css, [], WFC_PLUGIN_VERSION . '.' . filemtime( WFC_PLUGIN_PATH . $css ) );
		wp_enqueue_script( 'wfc-admin', WFC_PLUGIN_URL . $js, [], WFC_PLUGIN_VERSION . '.' . filemtime( WFC_PLUGIN_PATH . $js ), true );
		wp_add_inline_script( 'wfc-admin', 'window.wfcLocalData = ' . wp_json_encode( self::localData() ) . ';', 'before' );
	}

	public static function localData(): array {
		return [
			'ajax_url'      => admin_url( 'admin-ajax.php' ),
			'dist_url'      => WFC_PLUGIN_URL . 'assets/admin/js/dist/',
			'rules_url'     => admin_url( 'admin.php?page=' . WDR_PLUGIN_SLUG . '#/rules' ),
			'add_ons_url'   => admin_url( 'admin.php?page=' . WDR_PLUGIN_SLUG . '#/add-ons' ),
			'is_pro'        => Util::isPro(),
			'plugin_title'  => WFC_PLUGIN_NAME,
			'version'       => WFC_PLUGIN_VERSION,
			'nonce'         => WC::createNonce( self::NONCE ),
			// the filter drawer searches products / categories / … through Core's own `wdr_ajax_fetch` (its nonce)
			'core_nonce'    => WC::createNonce( 'rule-list-nonce' ),
			'labels'        => [
				'title'           => __( 'Collections', 'wdr-filter-collections' ),
				'back_to_rules'   => __( 'Back to Discount Rules', 'wdr-filter-collections' ),
				'add_collection'  => __( 'Add Collection', 'wdr-filter-collections' ),
				'collection'      => __( 'Collection', 'wdr-filter-collections' ),
				'loading'         => __( 'Loading…', 'wdr-filter-collections' ),
				'request_failed'  => __( 'The request failed. Please try again.', 'wdr-filter-collections' ),
			],
		];
	}
}
