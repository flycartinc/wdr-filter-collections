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
				'no_rules_found' => __( 'Create a collection for filters. Get started now!', 'wdr-filter-collections' ),
				'apply_text' => __( 'Apply', 'wdr-filter-collections' ),
				'add_collections' => __( 'Add Collections', 'wdr-filter-collections' ),
				'previous' => __( 'Prev', 'wdr-filter-collections' ),
				'next' => __( 'Next', 'wdr-filter-collections' ),
			],
			select_options => array(
				"bulk_action_options" => array(
                    array(
                        'value' => 'bulk_action',
                        'label' => __('Bulk Action', 'woo-discount-rules')
                    ), array(
                        'value' => 'active',
                        'label' => __('Enable', 'woo-discount-rules')
                    ), array(
                        'value' => 'draft',
                        'label' => __('Disable', 'woo-discount-rules')
                    ), array(
                        'value' => 'trash',
                        'label' => __('Delete', 'woo-discount-rules')
                    ),
                ),
				"limit_options" => array(
                    array("value" => "5", "label" => "5"),
                    array("value" => "10", "label" => "10"),
                    array("value" => "20", "label" => "20"),
                    array("value" => "50", "label" => "50"),
                    array("value" => "100", "label" => "100"),
                ),
			),
			'collection_list' => [
				'title' => __('Rule List', 'wdr-filter-collections'),
                'search_rules' => __('Search Rules', 'wdr-filter-collections'),
                'delete_rule_title' => __('Delete Rule?', 'wdr-filter-collections'),
                'delete_rule_message' => __('Do you want to delete this rule?', 'wdr-filter-collections'),
                'delete_ok' => __('Ok', 'wdr-filter-collections'),
                'delete_cancel' => __('Cancel', 'wdr-filter-collections'),
                'duplicate_cancel' => __('No', 'wdr-filter-collections'),
                'duplicate_rule_title' => __('Duplicate Rule?', 'wdr-filter-collections'),
                'duplicate_rule_message' => __('Are you sure want to duplicate this rule ?', 'wdr-filter-collections'),
                'duplicate_ok' => __('Yes', 'wdr-filter-collections'),
                'title_text' => __('Title', 'wdr-filter-collections'),
                'discount_type' => __('Discount Type', 'wdr-filter-collections'),
                'start_date' => __('Start Date', 'wdr-filter-collections'),
                'end_date' => __('End Date', 'wdr-filter-collections'),
                'status' => __('Status', 'wdr-filter-collections'),
                'bulk_action' => __('Bulk Action', 'wdr-filter-collections'),
                'language' => __('Language', 'wdr-filter-collections'),
                'action_text' => __('Action', 'wdr-filter-collections'),
                'disable_rules_title' => __('Disable Rules', 'wdr-filter-collections'),
                'disable_rules_desc' => __('Are you sure want to disable these selected rules?', 'wdr-filter-collections'),
                'disable_rules_ok' => __('Yes, Disable rules', 'wdr-filter-collections'),
                'disable_rules_cancel' => __('No, Keep rules', 'wdr-filter-collections'),
                'enable_rules_title' => __('Enable Rules', 'wdr-filter-collections'),
                'enable_rules_desc' => __('Are you sure want to enable these selected rules?', 'wdr-filter-collections'),
                'enable_rules_ok' => __('Yes, Enable rules', 'wdr-filter-collections'),
                'enable_rules_cancel' => __('No, Keep rules', 'wdr-filter-collections'),
                'delete_rules_title' => __('Delete Rules?', 'wdr-filter-collections'),
                'delete_rules_desc' => __('Are you sure want to delete these selected rules?', 'wdr-filter-collections'),
                'delete_rules_ok' => __('Yes, Delete rules', 'wdr-filter-collections'),
                'delete_rules_cancel' => __('No, Keep rules', 'wdr-filter-collections'),
			],
		] );
	}
}