<?php

namespace WFC\App;

use WFC\App\Controllers\Admin\Page;

defined( 'ABSPATH' ) || exit;

/** Every hook the add-on adds, once Discount Rules v3 is running (Helpers\Plugin::boot). */
class Route {
	public static function init(): void {
		if ( ! is_admin() ) {
			return;
		}
		add_filter( 'wdr_addon_list', [ Page::class, 'addonEntry' ] );
		add_action( 'wdr_addons_page', [ Page::class, 'render' ] );
		add_action( 'admin_enqueue_scripts', [ Page::class, 'enqueue' ] );
	}
}
