<?php

namespace WFC\App\Controllers;

use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;
use WFC\App\Helpers\Common;

defined( 'ABSPATH' ) || exit;


class Labels {
	/**
	 * Get local data.
	 * @return void
	 */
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
				'collection_save_nonce' => WC::createNonce( 'collection-save-nonce' ),
			],
		] );
	}

	/**
	 * Get labels.
	 * @return void
	 */
	public static function getLabels() {
		if ( ! Common::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		$filter_options = \WDR\Core\Controllers\Admin\Labels::getFilterTypeFormat();
		foreach ( $filter_options as $key => $option ) {
			if ( ! empty( $option['value'] ) && in_array( $option['value'], [ 'all_products', 'collections' ] ) ) {
				unset( $filter_options[ $key ] );
			}
		}
		wp_send_json_success( [
			'common'          => [
				'enter_two_character_text' =>  __('Please enter at least 2 characters','wdr-filter-collections' ),
				'no_data_text'         => __('No data available','wdr-filter-collections' ),
				'no_collections_found' => __( 'Oops, it appears that the collection you searched for was not found!', 'wdr-filter-collections' ),
				'delete_text'          => __( 'Delete', 'wdr-filter-collections' ),
				'add_collections'      => __( 'Add Collections', 'wdr-filter-collections' ),
				'previous'             => __( 'Prev', 'wdr-filter-collections' ),
				'add_filter'           => __( 'Add Filter', 'wdr-filter-collections' ),
				'next'                 => __( 'Next', 'wdr-filter-collections' ),
				'match_all'            => __( 'Match All', 'wdr-filter-collections' ),
				'match_any'            => __( 'Match Any', 'wdr-filter-collections' ),
				'edit_text'            => __( 'edit', 'wdr-filter-collections' ),
				'save'                 => __( 'Save', 'wdr-filter-collections' ),
				'add'                  => __( 'Add', 'wdr-filter-collections' ),
				'added'                => __( 'Added', 'wdr-filter-collections' ),
				'saved'                => __( 'Saved', 'wdr-filter-collections' ),
				'update'               => __( 'update', 'wdr-filter-collections' ),
				'updated'              => __( 'updated', 'wdr-filter-collections' ),
				'discount_rules_url'   =>   admin_url() . '?page=woo-discount-rules#/add-ons',
				'back_to_discount_rules'  => __( 'Back to Discount rules', 'wdr-filter-collections' ),
				'search'            => __( 'Search', 'wdr-filter-collections' ),
				'show_rule_used_alert' => __( 'Attention: This collection is linked to rules, so your changes will be reflect in all the linked rules', 'wdr-filter-collections' )
			],
			'select_options'  => [
				'bulk_action_options' => [
					[
						'value' => 'bulk_action',
						'label' => __( 'Bulk Action', 'wdr-filter-collections' )
					],
					[
						'value' => 'trash',
						'label' => __( 'Delete', 'wdr-filter-collections' )
					],
				],
				'limit_options'       => [
					[ 'value' => '5', 'label' => '5' ],
					[ 'value' => '10', 'label' => '10' ],
					[ 'value' => '20', 'label' => '20' ],
					[ 'value' => '50', 'label' => '50' ],
					[ 'value' => '100', 'label' => '100' ]
				],
				'filter_options'      => array_values( $filter_options ),
			],
			'collection_list' => [
				'title'                      => __( 'Collection List', 'wdr-filter-collections' ),
				'search_collections'         => __( 'Search Collections', 'wdr-filter-collections' ),
				'delete_collection_title'    => __( 'Delete Collection?', 'wdr-filter-collections' ),
				'delete_collection_message'  => __( 'Do you want to delete this collection?', 'wdr-filter-collections' ),
				'delete_ok'                  => __( 'Ok', 'wdr-filter-collections' ),
				'delete_cancel'              => __( 'Cancel', 'wdr-filter-collections' ),
				'bulk_delete_title'          => __( 'Delete Collections ?', 'wdr-filter-collections' ),
				'bulk_delete_desc'           => __( 'Do you want to delete these selected collections?', 'wdr-filter-collections' ),
				'bulk_delete_ok'             => __( 'Yes, Delete Collections', 'wdr-filter-collections' ),
				'bulk_delete_cancel'         => __( 'No, Keep Collections', 'wdr-filter-collections' ),
				'title_text'                 => __( 'Title', 'wdr-filter-collections' ),
				'created'                    => __( 'Created', 'wdr-filter-collections' ),
				'modified'                   => __( 'Modified', 'wdr-filter-collections' ),
				'discount_type'              => __( 'Discount Type', 'wdr-filter-collections' ),
				'start_date'                 => __( 'Start Date', 'wdr-filter-collections' ),
				'end_date'                   => __( 'End Date', 'wdr-filter-collections' ),
				'status'                     => __( 'Status', 'wdr-filter-collections' ),
				'bulk_action'                => __( 'Bulk Action', 'wdr-filter-collections' ),
				'language'                   => __( 'Language', 'wdr-filter-collections' ),
				'action_text'                => __( 'Action', 'wdr-filter-collections' ),
				'disable_collections_title'  => __( 'Disable Collections', 'wdr-filter-collections' ),
				'disable_collections_desc'   => __( 'Are you sure want to disable these selected collections?', 'wdr-filter-collections' ),
				'disable_collections_ok'     => __( 'Yes, Disable collections', 'wdr-filter-collections' ),
				'disable_collections_cancel' => __( 'No, Keep collections', 'wdr-filter-collections' ),
				'enable_collections_title'   => __( 'Enable Collections', 'wdr-filter-collections' ),
				'enable_collections_desc'    => __( 'Are you sure want to enable these selected collections?', 'wdr-filter-collections' ),
				'enable_collections_ok'      => __( 'Yes, Enable collections', 'wdr-filter-collections' ),
				'enable_collections_cancel'  => __( 'No, Keep collections', 'wdr-filter-collections' ),
				'delete_collections_title'   => __( 'Delete Collections?', 'wdr-filter-collections' ),
				'delete_collections_desc'    => __( 'Are you sure want to delete these selected collections?', 'wdr-filter-collections' ),
				'delete_collections_ok'      => __( 'Yes, Delete collections', 'wdr-filter-collections' ),
				'delete_collections_cancel'  => __( 'No, Keep collections', 'wdr-filter-collections' ),
			],
			'collection'      => [
				'empty_filter_warning' => __( 'Please choose at least one filter in order to activate this collection.', 'wdr-filter-collections' ),
				'save_collection'      => __( 'Save', 'wdr-filter-collections' ),
				'save_and_close'       => __( 'Save & Close', 'wdr-filter-collections' ),
				'cancel_text'          => __( 'Cancel', 'wdr-filter-collections' ),
			],
			'filters'         => [
				'title'                    => __( 'Filters', 'wdr-filter-collections' ),
				'filter_relationship'      => __( 'Relation type', 'wdr-filter-collections' ),
				'desc'                     => __( 'Choose products / categories / tags / attributes that gets the discount', 'wdr-filter-collections' ),
				'not_in_list_warning_text' => __( "Include an 'All products' filter with the 'Not in list' type to apply the discount to all products, excluding the specific filter.", 'wdr-filter-collections' ),
				'products'                 => [
					'description' => __( 'Choose products that get the discount using "In List". If you want to exclude a few products, choose "Not In List" and select the products you wanted to exclude from discount. (You can add multiple filters)', 'wdr-filter-collections' ),
				],
				'product_category'         => [
					'description' => __( 'Choose categories that get the discount using "In List". If you want to exclude a few categories, choose "Not In List" and select the categories you wanted to exclude from discount. (You can add multiple filters of same type)', 'wdr-filter-collections' ),
				],
				'product_attributes'       => [
					'description' => __( 'Choose attributes that get the discount using "In List". If you want to exclude a few attributes, choose "Not In List" and select the attributes you wanted to exclude from discount. (You can add multiple filters of same type)', 'wdr-filter-collections' ),
				],
				'product_tags'             => [
					'description' => __( 'Choose tags that get the discount using "In List". If you want to exclude a few tags, choose "Not In List" and select the tags you wanted to exclude from discount. (You can add multiple filters of same type)', 'wdr-filter-collections' ),
				],
				'product_sku'              => [
					'description' => __( 'Choose SKU that get the discount using "In List". If you want to exclude a few SKU, choose "Not In List" and select the SKU you wanted to exclude from discount. (You can add multiple filters of same type)', 'wdr-filter-collections' ),
				],
				'product_on_sale'          => [
					'description' => __( 'Choose whether you want to include (or exclude) products on sale (those having a sale price) for the discount', 'wdr-filter-collections' ),
				],
			]
		] );
	}
}