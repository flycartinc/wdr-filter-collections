<?php

namespace WFC\App;

use WDR\Core\Helpers\Util;
use WDR\Core\Models\Custom\RuleModel;
use WFC\App\Controllers\Admin\Collections;
use WFC\App\Controllers\Admin\Page;
use WFC\App\Filters\Collection;
use WFC\App\Rules\BuyXGetYCollections;

defined( 'ABSPATH' ) || exit;

/** Every hook the add-on adds, once Discount Rules v3 is running (Helpers\Plugin::boot). */
class Route {
	public static function init(): void {
		add_filter( 'wdr_filters', [ __CLASS__, 'addFilter' ] );
		add_filter( 'wdr_buy_x_get_y_type_options', [ __CLASS__, 'addGetYType' ] );
		add_filter( 'wdr_buy_x_get_y_sub_type_object', [ __CLASS__, 'getYTypeObject' ], 10, 2 );
		add_filter( 'wdr_buy_x_get_y_is_get_product', [ __CLASS__, 'isGetProduct' ], 10, 3 );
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

	// Buy X Get Y – Collections: its class uses Pro's trait, so every hook asks for Pro before it touches the class — a rule of
	// this type left behind in Free (Pro deactivated) must never load it.

	/** The Get Y type in the rule editor; the editor draws its range from this option (no editor code of ours). */
	public static function addGetYType( array $options ): array {
		if ( Util::isPro() ) {
			$options[] = [
				'value'       => BuyXGetYCollections::TYPE,
				'label'       => __( 'Buy X Get Y - Collections', 'wdr-filter-collections' ),
				'range_field' => 'collections',
				'search_key'  => 'collections',
				'placeholder' => __( 'Search collections', 'wdr-filter-collections' ),
				'range_label' => __( 'Collections', 'wdr-filter-collections' ),
			];
		}

		return $options;
	}

	/** Pro's BuyXGetY asks for the sub-type object of a type it does not know. */
	public static function getYTypeObject( $object, $type ) {
		return null === $object && BuyXGetYCollections::TYPE === $type && Util::isPro() ? new BuyXGetYCollections() : $object;
	}

	/** Page cache: a product in a range's collections is a Get Y product (its price can follow the cart). */
	public static function isGetProduct( $is_get_product, RuleModel $rule, \WC_Product $product ): bool {
		$data = $rule->getDiscountData();
		if ( $is_get_product || BuyXGetYCollections::TYPE !== ( $data['type'] ?? '' ) || ! Util::isPro() ) {
			return (bool) $is_get_product;
		}
		foreach ( (array) ( $data['ranges'] ?? [] ) as $range ) {
			if ( is_array( $range ) && BuyXGetYCollections::isDiscountableProduct( $product, $range ) ) {
				return true;
			}
		}

		return false;
	}
}
