<?php

namespace WFC\App\Controllers;

use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;
use WFC\App\Helpers\Common;

defined( 'ABSPATH' ) || exit;


class Labels {
	public static function getLocalData() {
		wp_send_json_success( [
			'ajax_url'     => admin_url( 'admin-ajax.php' ),
			'is_pro'       => Util::isPro(),
			'plugin_title' => WFC_PLUGIN_NAME,
			'version'      => WFC_PLUGIN_VERSION,
			'admin_url'    => admin_url( 'admin.php' ),
			'nonce'        => [
				'collection_list_nonce' => WC::createNonce( 'collection-list-nonce' ),
				'collection_edit_nonce' => WC::createNonce( 'collection-edit-nonce' ),
			],
		] );
	}

	public static function getLabels() {
		if ( ! Common::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		wp_send_json_success( [
			'common'          => [
				'no_collections_found' => __( 'Create a collection for filters. Get started now!', 'wdr-filter-collections' ),
				'apply_text' => __( 'Apply', 'wdr-filter-collections' ),
				'add_collections' => __( 'Add Collections', 'wdr-filter-collections' ),
				'previous' => __( 'Prev', 'wdr-filter-collections' ),
				'next' => __( 'Next', 'wdr-filter-collections' ),
			],
			select_options => array(
				"bulk_action_options" => array(
                    array(
                        'value' => 'bulk_action',
                        'label' => __('Bulk Action', 'wdr-filter-collections')
                    ), array(
                        'value' => 'trash',
                        'label' => __('Delete', 'wdr-filter-collections')
                    ),
                ),
				"limit_options" => array(
                    array("value" => "5", "label" => "5"),
                    array("value" => "10", "label" => "10"),
                    array("value" => "20", "label" => "20"),
                    array("value" => "50", "label" => "50"),
                    array("value" => "100", "label" => "100"),
                ),
                "filter_options"=> self::getFilterTypeFormat(),
			),
			'collection_list' => [
				'title' => __('Collection List', 'wdr-filter-collections'),
                'search_collections' => __('Search Collections', 'wdr-filter-collections'),
                'delete_collection_title' => __('Delete Collection?', 'wdr-filter-collections'),
                'delete_collection_message' => __('Do you want to delete this collection?', 'wdr-filter-collections'),
                'delete_ok' => __('Ok', 'wdr-filter-collections'),
                'delete_cancel' => __('Cancel', 'wdr-filter-collections'),
                'duplicate_cancel' => __('No', 'wdr-filter-collections'),
                'duplicate_collection_title' => __('Duplicate Collection?', 'wdr-filter-collections'),
                'duplicate_collection_message' => __('Are you sure want to duplicate this collection ?', 'wdr-filter-collections'),
                'duplicate_ok' => __('Yes', 'wdr-filter-collections'),
                'title_text' => __('Title', 'wdr-filter-collections'),
                'discount_type' => __('Discount Type', 'wdr-filter-collections'),
                'start_date' => __('Start Date', 'wdr-filter-collections'),
                'end_date' => __('End Date', 'wdr-filter-collections'),
                'status' => __('Status', 'wdr-filter-collections'),
                'bulk_action' => __('Bulk Action', 'wdr-filter-collections'),
                'language' => __('Language', 'wdr-filter-collections'),
                'action_text' => __('Action', 'wdr-filter-collections'),
                'disable_collections_title' => __('Disable Collections', 'wdr-filter-collections'),
                'disable_collections_desc' => __('Are you sure want to disable these selected collections?', 'wdr-filter-collections'),
                'disable_collections_ok' => __('Yes, Disable collections', 'wdr-filter-collections'),
                'disable_collections_cancel' => __('No, Keep collections', 'wdr-filter-collections'),
                'enable_collections_title' => __('Enable Collections', 'wdr-filter-collections'),
                'enable_collections_desc' => __('Are you sure want to enable these selected collections?', 'wdr-filter-collections'),
                'enable_collections_ok' => __('Yes, Enable collections', 'wdr-filter-collections'),
                'enable_collections_cancel' => __('No, Keep collections', 'wdr-filter-collections'),
                'delete_collections_title' => __('Delete Collections?', 'wdr-filter-collections'),
                'delete_collections_desc' => __('Are you sure want to delete these selected collections?', 'wdr-filter-collections'),
                'delete_collections_ok' => __('Yes, Delete collections', 'wdr-filter-collections'),
                'delete_collections_cancel' => __('No, Keep collections', 'wdr-filter-collections'),
			],
            'collection'=>[
                "empty_filter_warning"      => __( "Please choose at least one filter in order to activate this collection.", "wdr-filter-collections"),
            ],
            'filters'=>[
                'title'                    => __( 'Filters', 'woo-discount-rules' ),
				'desc'                     => __( 'Choose products / categories / tags / attributes that gets the discount', 'woo-discount-rules' ),
				'not_in_list_warning_text' => __( "Include an 'All products' filter with the 'Not in list' type to apply the discount to all products, excluding the specific filter.", 'woo-discount-rules' ),
				'all_products'             => array(
					'description' => __( 'Discount applies to all eligible products in the store', 'woo-discount-rules' ),
				),
				'products'                 => array(
					'description' => __( 'Choose products that get the discount using "In List". If you want to exclude a few products, choose "Not In List" and select the products you wanted to exclude from discount. (You can add multiple filters)', 'woo-discount-rules' ),
				),
				'product_category'         => array(
					'description' => __( 'Choose categories that get the discount using "In List". If you want to exclude a few categories, choose "Not In List" and select the categories you wanted to exclude from discount. (You can add multiple filters of same type)', 'woo-discount-rules' ),
				),
				'product_attributes'       => array(
					'description' => __( 'Choose attributes that get the discount using "In List". If you want to exclude a few attributes, choose "Not In List" and select the attributes you wanted to exclude from discount. (You can add multiple filters of same type)', 'woo-discount-rules' ),
				),
				'product_tags'             => array(
					'description' => __( 'Choose tags that get the discount using "In List". If you want to exclude a few tags, choose "Not In List" and select the tags you wanted to exclude from discount. (You can add multiple filters of same type)', 'woo-discount-rules' ),
				),
				'product_sku'              => array(
					'description' => __( 'Choose SKU that get the discount using "In List". If you want to exclude a few SKU, choose "Not In List" and select the SKU you wanted to exclude from discount. (You can add multiple filters of same type)', 'woo-discount-rules' ),
				),
				'product_on_sale'          => array(
					'description' => __( 'Choose whether you want to include (or exclude) products on sale (those having a sale price) for the discount', 'woo-discount-rules' ),
				),
            ]
		] );
	}
}