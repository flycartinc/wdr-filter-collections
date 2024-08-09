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

if ( ! function_exists( 'isWDRPluginVersion' ) ) {
	function isWDRV2Version() {
		$plugin_path = WP_PLUGIN_DIR . '/woo-discount-rules/woo-discount-rules.php';
		if ( ! file_exists( $plugin_path ) ) {
			$plugin_path = WP_PLUGIN_DIR . '/woo-discount-rules-pro/woo-discount-rules-pro.php';
		}
		if ( ! file_exists( $plugin_path ) || ! function_exists( 'get_plugin_data' ) ) {
			return false;
		}
		$plugin_data = get_plugin_data( $plugin_path );


		return is_array( $plugin_data ) && ! empty( $plugin_data['Version'] ) && version_compare( $plugin_data['Version'], '2.9.0', '<' );
	}
}
// declare WooCommerce feature compatibility
add_action( 'before_woocommerce_init', function () {
	if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );
	}
} );

// checked Discount rule available and checked is v2 discount version
if ( ! isWDRDiscountRuleActive() || isWDRV2Version() ) {
	return;
}
defined( 'WFC_PLUGIN_NAME' ) || define( 'WFC_PLUGIN_NAME', __( 'Discount Rules: Collections', 'wdr-filter-collections' ) );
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
\WFC\App\Setup::init();
add_action( 'wdr_after_init', [ \WFC\App\Route::class, 'init' ] );
