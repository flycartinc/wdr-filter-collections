<?php
/**
 * Plugin Name:       Discount Rules: Collections
 * Plugin URI:        https://flycart.org
 * Description:       Collection filter for Discount Rule.
 * Version:           1.0.0
 * Requires at least: 5.3
 * Requires PHP:      7.4.0
 * Author:            Flycart
 * Author URI:        https://flycart.org
 * Text Domain:       wdr-filter-collections
 * Domain Path:       /i18n/languages
 * License:           GPL v3 or later
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.html
 * Requires Plugins:  woo-discount-rules
 */
defined( 'ABSPATH' ) || exit;
if ( ! function_exists( 'isWDRDiscountRuleActive' ) ) {
	function isWDRDiscountRuleActive() {
		$active_plugins = apply_filters( 'active_plugins', get_option( 'active_plugins', [] ) );
		if ( is_multisite() ) {
			$active_plugins = array_merge( $active_plugins, get_site_option( 'active_sitewide_plugins', [] ) );
		}

		return in_array( 'woo-discount-rules-pro/woo-discount-rules-pro.php', $active_plugins, false ) || in_array( 'woo-discount-rules/woo-discount-rules.php', $active_plugins, false );
	}
}

/**
 * Check discount rules plugin is latest.
 */
if ( ! function_exists( 'isWDRLatestVersion' ) ) {
	function isWDRLatestVersion() {
		$db_version = get_option( 'wdr_db_version', '' );
		if ( ! empty( $db_version ) ) {
			return ( version_compare( $db_version, '2.9.99', '>=' ) );
		}
		return false;
	}
}
// declare WooCommerce feature compatibility
add_action( 'before_woocommerce_init', function () {
	if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );
	}
} );

// checked Discount rule available and checked is v2 discount version
if ( ! isWDRDiscountRuleActive() || !isWDRLatestVersion() ) {
	return;
}
defined( 'WFC_PLUGIN_NAME' ) || define( 'WFC_PLUGIN_NAME', 'Discount Rules: Collections');
defined( 'WFC_PLUGIN_FILE' ) || define( 'WFC_PLUGIN_FILE', __FILE__ );
defined( 'WFC_PLUGIN_PATH' ) || define( 'WFC_PLUGIN_PATH', plugin_dir_path( __FILE__ ) );
defined( 'WFC_PLUGIN_URL' ) || define( 'WFC_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
defined( 'WFC_PLUGIN_VERSION' ) || define( 'WFC_PLUGIN_VERSION', "1.0.0" );
defined( 'WFC_PLUGIN_SLUG' ) || define( 'WFC_PLUGIN_SLUG', 'wdr-filter-collections' );
if ( ! file_exists( WFC_PLUGIN_PATH . 'vendor/autoload.php' ) ) {
	return;
}
require WFC_PLUGIN_PATH . 'vendor/autoload.php';

if ( ! class_exists( '\WFC\App\Route' ) ) {
	return;
}

add_action( 'plugins_loaded', function () {
	if ( function_exists( 'load_plugin_textdomain' ) ) {
		load_plugin_textdomain( 'wdr-filter-collections', false, basename( dirname( __FILE__ ) ) . '/i18n/languages/' );
	}
});

if (! method_exists(\WFC\App\Route::class, 'init')) return;

\WFC\App\Setup::init();
add_action( 'wdr_after_init', [ \WFC\App\Route::class, 'init' ] );
