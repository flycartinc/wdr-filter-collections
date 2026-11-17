<?php

namespace WFC\App;

use WFC\App\Models\Collections;

defined( 'ABSPATH' ) || exit;

/**
 * Lifecycle: the add-on's slug in Discount Rules' `wdr_active_addons` (its Add-ons menu exists only while that list has a slug),
 * the collections table (created, and later altered, by `wfc_db_version`; never dropped — not on deactivate, not on uninstall),
 * and the old v2 add-on switched off. Which rules use a collection is read from the rules table when asked (Collections::usedBy),
 * so there is no link table.
 */
class Setup {
	const ADDON_SLUG = 'wdr-filter-collections';
	/** The v2 add-on: fatal on a v3 site (its v2-Pro trait is missing) — docs/v3/collections-addon.md V0 / V18. */
	const OLD_ADDON = 'wdr-collections/wdr-collections.php';
	/** Bump with every table change; `dbDelta` brings an existing table to the new definition. */
	const DB_VERSION = '1';
	const DB_VERSION_OPTION = 'wfc_db_version';

	public static function init(): void {
		register_activation_hook( WFC_PLUGIN_FILE, [ __CLASS__, 'activate' ] );
		register_deactivation_hook( WFC_PLUGIN_FILE, [ __CLASS__, 'deactivate' ] );
	}

	public static function activate(): void {
		self::deactivateOldAddon();
		self::registerAddon();
	}

	public static function deactivate(): void {
		$addons = (array) get_option( 'wdr_active_addons', [] );
		$left   = array_values( array_diff( $addons, [ self::ADDON_SLUG ] ) );
		if ( $left !== $addons ) {
			update_option( 'wdr_active_addons', $left );
		}
	}

	/** Idempotent: also on every boot, so the menu comes back after something cleared the option. */
	public static function registerAddon(): void {
		$addons = (array) get_option( 'wdr_active_addons', [] );
		if ( ! in_array( self::ADDON_SLUG, $addons, true ) ) {
			$addons[] = self::ADDON_SLUG;
			update_option( 'wdr_active_addons', $addons );
		}
	}

	public static function deactivateOldAddon(): void {
		if ( ! function_exists( 'is_plugin_active' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}
		if ( is_plugin_active( self::OLD_ADDON ) ) {
			deactivate_plugins( self::OLD_ADDON );
		}
	}

	public static function maybeCreateTables(): void {
		if ( get_option( self::DB_VERSION_OPTION ) === self::DB_VERSION ) {
			return;
		}
		( new Collections() )->create();
		update_option( self::DB_VERSION_OPTION, self::DB_VERSION );
	}
}
