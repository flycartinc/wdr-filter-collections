<?php

namespace WFC\App\Helpers;

use WFC\App\Route;
use WFC\App\Setup;

defined( 'ABSPATH' ) || exit;

/**
 * When the add-on runs, and why not. Discount Rules' v3 Core fires `wdr_after_init` only after its own checks passed (v3's minimum:
 * PHP 8.1, WordPress 7.1, WooCommerce 11.3 — the same as our header — or lower where support's snippet lowered it) and never in v2
 * mode, so reaching `boot()` is the requirement check; `failure()` only explains, in wp-admin, why it was not reached.
 */
class Plugin {
	/** @var bool */
	private static $booted = false;

	public static function boot(): void {
		if ( self::$booted ) {
			return;
		}
		self::$booted = true;
		Setup::maybeCreateTables();
		Setup::registerAddon();
		Route::init();
	}

	public static function isBooted(): bool {
		return self::$booted;
	}

	/** @hooked init */
	public static function noticeWhenNotBooted(): void {
		if ( self::$booted || ! is_admin() ) {
			return;
		}
		$failure = self::failure();
		add_action( 'admin_notices', function () use ( $failure ) {
			// translated when printed, never before init
			echo '<div class="notice notice-error"><p>' . esc_html( self::message( $failure ) ) . '</p></div>';
		}, 1 );
	}

	/** The first requirement the site misses; `wdr_v3` when none of the others explains it. */
	public static function failure(): string {
		if ( version_compare( PHP_VERSION, WFC_REQUIRED_PHP_VERSION, '<' ) ) {
			return 'php';
		}
		if ( version_compare( get_bloginfo( 'version' ), WFC_REQUIRED_WP_VERSION, '<' ) ) {
			return 'wp';
		}
		if ( ! self::isActive( 'woocommerce/woocommerce.php' ) ) {
			return 'wc';
		}
		$wc_version = defined( 'WC_VERSION' ) ? WC_VERSION : (string) get_option( 'woocommerce_version', '0' );
		if ( version_compare( $wc_version, WFC_REQUIRED_WC_VERSION, '<' ) ) {
			return 'wc_version';
		}
		if ( ! self::isActive( 'woo-discount-rules/woo-discount-rules.php' ) && ! self::isActive( 'woo-discount-rules-pro/woo-discount-rules-pro.php' ) ) {
			return 'wdr';
		}

		return 'wdr_v3';
	}

	public static function message( string $failure ): string {
		switch ( $failure ) {
			case 'php':
				/* translators: 1: plugin name, 2: PHP version */
				return sprintf( __( '%1$s requires PHP %2$s or later.', 'wdr-filter-collections' ), WFC_PLUGIN_NAME, WFC_REQUIRED_PHP_VERSION );
			case 'wp':
				/* translators: 1: plugin name, 2: WordPress version */
				return sprintf( __( '%1$s requires WordPress %2$s or later.', 'wdr-filter-collections' ), WFC_PLUGIN_NAME, WFC_REQUIRED_WP_VERSION );
			case 'wc':
				/* translators: %s: plugin name */
				return sprintf( __( '%s requires WooCommerce to be installed and active.', 'wdr-filter-collections' ), WFC_PLUGIN_NAME );
			case 'wc_version':
				/* translators: 1: plugin name, 2: WooCommerce version */
				return sprintf( __( '%1$s requires WooCommerce %2$s or later.', 'wdr-filter-collections' ), WFC_PLUGIN_NAME, WFC_REQUIRED_WC_VERSION );
			case 'wdr':
				/* translators: %s: plugin name */
				return sprintf( __( '%s requires Discount Rules for WooCommerce (free or PRO) to be installed and active.', 'wdr-filter-collections' ), WFC_PLUGIN_NAME );
			default:
				/* translators: %s: plugin name */
				return sprintf( __( '%s requires Discount Rules to run in v3 mode.', 'wdr-filter-collections' ), WFC_PLUGIN_NAME );
		}
	}

	public static function isActive( string $plugin_file ): bool {
		$active = (array) apply_filters( 'active_plugins', get_option( 'active_plugins', [] ) );
		if ( is_multisite() ) {
			$active = array_merge( $active, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
		}

		return in_array( $plugin_file, $active, true );
	}
}
