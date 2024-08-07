<?php

namespace WFC\App;

use WDR\Core\Helpers\Plugin;
use WFC\App\Models\Collections;
use WFC\App\Models\RuleCollections;

defined( 'ABSPATH' ) || exit;

class Setup {
	public static function init() {
		register_activation_hook( WFC_PLUGIN_FILE, [ __CLASS__, 'activate' ] );
		register_deactivation_hook( WFC_PLUGIN_FILE, [ __CLASS__, 'deactivate' ] );
		register_uninstall_hook( WFC_PLUGIN_FILE, [ __CLASS__, 'uninstall' ] );

		add_action( 'plugins_loaded', [ __CLASS__, 'maybeRunMigration' ] );
		add_action( 'upgrader_process_complete', [ __CLASS__, 'maybeRunMigration' ] );
	}

	/**
	 * Run plugin activation scripts.
	 */
	public static function activate() {
		Plugin::checkDependencies();
		self::maybeRunMigration();
		$slug ="wdr-filter-collections";
		$active_addons = (array) get_option( 'wdr_active_addons', [] );
		if ( ! in_array( $slug, $active_addons ) ) {
			$active_addons[] = $slug;
		}
		update_option( 'wdr_active_addons', $active_addons );
	}

	/**
	 * Run plugin activation scripts.
	 */
	public static function deactivate() {
		$slug ="wdr-filter-collections";
		$active_addons = (array) get_option( 'wdr_active_addons', [] );
		if ( in_array( $slug, $active_addons ) ) {
			if ( ( $key = array_search( $slug, $active_addons ) ) !== false ) {
				unset( $active_addons[ $key ] );
			}
		}
		update_option( 'wdr_active_addons', $active_addons );
	}

	/**
	 * Run plugin activation scripts.
	 */
	public static function uninstall() {
		// silence is golden
	}

	/**
	 * Maybe run database migration.
	 */
	public static function maybeRunMigration() {
		$db_version = get_option( 'wfc_version', '0.0.1' );
		
		if ( version_compare( $db_version, WFC_PLUGIN_VERSION, '<' ) || TRUE ) {
			self::runMigration();
			update_option( 'wfc_version', WFC_PLUGIN_VERSION );
		}
	}

	/**
	 * Run database migration
	 */
	private static function runMigration() {
		$models = [
			new RuleCollections(),
			new Collections()
		];

		foreach ( $models as $model ) {
			if ( is_a( $model, '\WDR\Core\Models\Custom\BaseModel' ) ) {
				$model->create();
			}
		}
	}
}