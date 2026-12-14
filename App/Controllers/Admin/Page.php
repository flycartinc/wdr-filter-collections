<?php

namespace WFC\App\Controllers\Admin;

use WDR\Core\Controllers\Store\Common;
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
		// over the remote list's entry (static.flycart.net discount_rule/list.json), not instead of it: its icon, add-on link and
		// requirements stay on the card
		$addons[ Setup::ADDON_SLUG ] = array_merge( $addons[ Setup::ADDON_SLUG ] ?? [], [
			'name'        => __( 'Collections', 'wdr-filter-collections' ),
			'label'       => __( 'Features', 'wdr-filter-collections' ),
			'author'      => 'Flycart',
			'version'     => WFC_PLUGIN_VERSION,
			'description' => __( 'Group products once (products, categories, tags, attributes, SKU, on sale) and use the group in many rules: the Collections filter and Buy X Get Y - Collections.', 'wdr-filter-collections' ),
			'plugin_file' => plugin_basename( WFC_PLUGIN_FILE ),
			'page_url'    => '{addon_page}',
			'is_pro'      => true,
			'is_external' => true,
		] );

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
		// other plugins' admin notices off on this page, the licence error kept — as Discount Rules does on its own page (Common::enqueueAdminAssets)
		Common::suppressHooks( [
			'admin_notices' => [ 'WDR\Pro\Helpers\License|showLicenseErrorMessage' ],
		], [ 'admin_notices' ] );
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
			'docs_url'      => 'https://docs.flycart.org/en/articles/6465907-collections?utm_source=wdr-collections&utm_campaign=doc&utm_medium=text-click&utm_content=documentation',
			'upgrade_url'   => 'https://www.flycart.org/products/wordpress/woocommerce-discount-rules?utm_source=wdr-collections&utm_campaign=doc&utm_medium=text-click&utm_content=unlock_pro',
			'is_pro'        => Util::isPro(),
			'plugin_title'  => WFC_PLUGIN_NAME,
			'version'       => WFC_PLUGIN_VERSION,
			'nonce'         => WC::createNonce( self::NONCE ),
			// the filter drawer searches products / categories / … through Core's own `wdr_ajax_fetch` (its nonce)
			'core_nonce'    => WC::createNonce( 'rule-list-nonce' ),
			'labels'        => self::labels(),
		];
	}

	/** Every text the app shows; `%s` / `%d` / `%1$s` in them are filled in by the app (helpers/local.ts label()). */
	private static function labels(): array {
		return [
			// common
			'title'                  => __( 'Collections', 'wdr-filter-collections' ),
			'back_to_rules'          => __( 'Back to Discount Rules', 'wdr-filter-collections' ),
			'request_failed'         => __( 'The request failed. Please try again.', 'wdr-filter-collections' ),
			'edit'                   => __( 'Edit', 'wdr-filter-collections' ),
			'delete'                 => __( 'Delete', 'wdr-filter-collections' ),
			'cancel'                 => __( 'Cancel', 'wdr-filter-collections' ),
			'save'                   => __( 'Save', 'wdr-filter-collections' ),
			'ok'                     => __( 'OK', 'wdr-filter-collections' ),
			'pro'                    => __( 'Pro', 'wdr-filter-collections' ),
			'select'                 => __( 'Select', 'wdr-filter-collections' ),
			'enter_two_characters'   => __( 'Please enter 2 or more characters', 'wdr-filter-collections' ),
			'no_data'                => __( 'No data available', 'wdr-filter-collections' ),
			// list
			'add_collection'         => __( 'Add New Collection', 'wdr-filter-collections' ),
			'documentation'          => __( 'Documentation', 'wdr-filter-collections' ),
			'search_placeholder'     => __( 'Search by title or #ID', 'wdr-filter-collections' ),
			'select_all'             => __( 'Select all', 'wdr-filter-collections' ),
			'col_title'              => __( 'Title', 'wdr-filter-collections' ),
			'col_filters'            => __( 'Filters', 'wdr-filter-collections' ),
			'col_created'            => __( 'Created', 'wdr-filter-collections' ),
			'col_modified'           => __( 'Modified', 'wdr-filter-collections' ),
			'col_action'             => __( 'Action', 'wdr-filter-collections' ),
			/* translators: 1: user name, 2: date and time */
			'by_on'                  => __( 'By: %1$s, On: %2$s', 'wdr-filter-collections' ),
			'no_collections'         => __( 'No collections found.', 'wdr-filter-collections' ),
			'search_empty'           => __( 'No collections match your search.', 'wdr-filter-collections' ),
			/* translators: %d: number of selected collections */
			'selected_count'         => __( '%d selected', 'wdr-filter-collections' ),
			'delete_selected'        => __( 'Delete selected', 'wdr-filter-collections' ),
			'delete_title'           => __( 'Delete collection?', 'wdr-filter-collections' ),
			'delete_many_title'      => __( 'Delete collections?', 'wdr-filter-collections' ),
			'delete_message'         => __( 'The collection will be deleted permanently.', 'wdr-filter-collections' ),
			/* translators: %d: number of collections */
			'delete_many_message'    => __( 'The %d selected collections will be deleted permanently.', 'wdr-filter-collections' ),
			'deleted_one'            => __( 'Collection deleted.', 'wdr-filter-collections' ),
			/* translators: %d: number of collections */
			'deleted_many'           => __( '%d collections deleted.', 'wdr-filter-collections' ),
			'delete_refused_title'   => __( 'Collection in use', 'wdr-filter-collections' ),
			'delete_refused_message' => __( 'These rules use the collection, so it was not deleted. Remove it from the rules first:', 'wdr-filter-collections' ),
			// edit
			'new_collection'         => __( 'New Collection', 'wdr-filter-collections' ),
			'edit_collection'        => __( 'Edit Collection', 'wdr-filter-collections' ),
			'collection_id'          => __( '#Collection ID:', 'wdr-filter-collections' ),
			'save_close'             => __( 'Save & Close', 'wdr-filter-collections' ),
			'title_heading'          => __( 'Title', 'wdr-filter-collections' ),
			'title_placeholder'      => __( 'Collection Title', 'wdr-filter-collections' ),
			'filters_title'          => __( 'Filters', 'wdr-filter-collections' ),
			'filters_desc'           => __( 'Choose the products that belong to this collection (products, categories, attributes, tags, SKU and so on). Use "Not in list" to leave some out.', 'wdr-filter-collections' ),
			'relation'               => __( 'Products must match', 'wdr-filter-collections' ),
			'match_all'              => __( 'Match All', 'wdr-filter-collections' ),
			'match_any'              => __( 'Match Any', 'wdr-filter-collections' ),
			'match_all_help'         => __( 'A product belongs to the collection when it passes every filter.', 'wdr-filter-collections' ),
			'match_any_help'         => __( 'A product belongs to the collection when it passes at least one filter.', 'wdr-filter-collections' ),
			'add_filter'             => __( 'Add filter', 'wdr-filter-collections' ),
			'no_filters'             => __( 'Add at least one filter: an empty collection matches no product.', 'wdr-filter-collections' ),
			'filter_error'           => __( 'This filter has an error. Edit it to fix it.', 'wdr-filter-collections' ),
			'remove_filter_title'    => __( 'Remove filter?', 'wdr-filter-collections' ),
			'remove_filter_message'  => __( 'The filter leaves the collection when you save it.', 'wdr-filter-collections' ),
			'save_used_title'        => __( 'Save a collection in use?', 'wdr-filter-collections' ),
			'save_used_message'      => __( 'These rules use this collection. Saving changes the products they discount:', 'wdr-filter-collections' ),
			// Free
			'locked_title'           => __( 'Collections is a Pro feature', 'wdr-filter-collections' ),
			'locked_message'         => __( 'Unlock this feature by upgrading to Discount Rules Pro: group products once and use the group in many rules.', 'wdr-filter-collections' ),
			'upgrade'                => __( 'Upgrade to Pro', 'wdr-filter-collections' ),
		];
	}
}
