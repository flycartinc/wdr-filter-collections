<?php

namespace WFC\App;

use WDR\Core\Helpers\Util;
use WFC\App\Controllers\Admin\Collections;
use WFC\App\Controllers\Admin\Page;
use WFC\App\Filters\Collection;

defined( 'ABSPATH' ) || exit;

/** Every hook the add-on adds, once Discount Rules v3 is running (Helpers\Plugin::boot). */
class Route {
	public static function init(): void {
		add_filter( 'wdr_filters', [ __CLASS__, 'addFilter' ] );
		if ( ! is_admin() ) {
			return;
		}
		add_filter( 'wdr_addon_list', [ Page::class, 'addonEntry' ] );
		add_action( 'wdr_addons_page', [ Page::class, 'render' ] );
		add_action( 'admin_enqueue_scripts', [ Page::class, 'enqueue' ] );
		add_action( 'wp_ajax_wfc_collections', [ Collections::class, 'list' ] );
		add_action( 'wp_ajax_wfc_collection', [ Collections::class, 'get' ] );
		add_action( 'wp_ajax_wfc_collection_save', [ Collections::class, 'save' ] );
		add_action( 'wp_ajax_wfc_collection_delete', [ Collections::class, 'delete' ] );
		add_action( 'wp_ajax_wfc_filter_validate', [ Collections::class, 'validateFilter' ] );
	}

	/** The rule filter "Collections" — locked in Free (no handler), as Core lists its other Pro filters. */
	public static function addFilter( array $filters ): array {
		$filters['collections'] = [
			'label'       => __( 'Collections', 'wdr-filter-collections' ),
			'description' => __( 'Choose collections whose products get the discount.', 'wdr-filter-collections' ),
		];
		if ( Util::isPro() ) {
			$filters['collections']['handler'] = Collection::class;
		}

		return $filters;
	}
}
