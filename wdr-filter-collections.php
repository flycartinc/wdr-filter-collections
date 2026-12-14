<?php
/**
 * Plugin Name:          Discount Rules: Collections
 * Plugin URI:           https://www.flycart.org
 * Description:          Reusable product collections for Discount Rules: a Collections filter and Buy X Get Y - Collections.
 * Version:              3.0.0
 * Requires at least:    7.1
 * Requires PHP:         8.1
 * Author:               Flycart
 * Author URI:           https://www.flycart.org
 * Text Domain:          wdr-filter-collections
 * Domain Path:          /i18n/languages
 * License:              GPL v3 or later
 * License URI:          https://www.gnu.org/licenses/gpl-3.0.html
 * WC requires at least: 11.3
 * WC tested up to:      11.3
 * Requires Plugins:     woocommerce
 */

defined( 'ABSPATH' ) || exit;

add_action( 'before_woocommerce_init', function () {
	if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'cart_checkout_blocks', __FILE__, true );
	}
} );

defined( 'WFC_PLUGIN_NAME' ) || define( 'WFC_PLUGIN_NAME', 'Discount Rules: Collections' );
defined( 'WFC_PLUGIN_VERSION' ) || define( 'WFC_PLUGIN_VERSION', '3.0.0' );
defined( 'WFC_PLUGIN_SLUG' ) || define( 'WFC_PLUGIN_SLUG', 'wdr-filter-collections' );
defined( 'WFC_PLUGIN_FILE' ) || define( 'WFC_PLUGIN_FILE', __FILE__ );
defined( 'WFC_PLUGIN_PATH' ) || define( 'WFC_PLUGIN_PATH', plugin_dir_path( __FILE__ ) );
defined( 'WFC_PLUGIN_URL' ) || define( 'WFC_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
defined( 'WFC_REQUIRED_PHP_VERSION' ) || define( 'WFC_REQUIRED_PHP_VERSION', '8.1.0' );
defined( 'WFC_REQUIRED_WP_VERSION' ) || define( 'WFC_REQUIRED_WP_VERSION', '7.1' );
defined( 'WFC_REQUIRED_WC_VERSION' ) || define( 'WFC_REQUIRED_WC_VERSION', '11.3' );

if ( ! file_exists( __DIR__ . '/vendor/autoload.php' ) ) {
	return;
}
require __DIR__ . '/vendor/autoload.php';

if ( ! class_exists( \WFC\App\Setup::class ) ) {
	return;
}

// Updates keep coming even while WooCommerce / Discount Rules are inactive.
if ( class_exists( \YahnisElsts\PluginUpdateChecker\v6\PucFactory::class ) ) {
	$wfc_update_checker = \YahnisElsts\PluginUpdateChecker\v6\PucFactory::buildUpdateChecker(
		'https://github.com/flycartinc/wdr-filter-collections',
		__FILE__,
		'wdr-filter-collections'
	);
	$wfc_update_checker->getVcsApi()->enableReleaseAssets();
}

// Lifecycle hooks on every load, so WordPress fires them whatever else is active.
\WFC\App\Setup::init();

// Discount Rules v3 Core loaded (`wdr_after_init` never fires in v2 mode): run when the site meets the requirements. Usually this
// file loads first (alphabetical); a network-active Discount Rules loads before it and has fired the hook already.
if ( did_action( 'wdr_after_init' ) ) {
	\WFC\App\Helpers\Plugin::boot();
} else {
	add_action( 'wdr_after_init', [ \WFC\App\Helpers\Plugin::class, 'boot' ] );
}

// Not running? Say why, once WordPress can translate.
add_action( 'init', [ \WFC\App\Helpers\Plugin::class, 'noticeWhenNotBooted' ] );
