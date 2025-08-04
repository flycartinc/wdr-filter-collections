<?php

namespace WFC\App\Controllers\Admin;

use Valitron\Validator;
use WDR\Core\Controllers\Admin\Rules;
use WDR\Core\Helpers\Input;
use WDR\Core\Helpers\Module;
use WDR\Core\Helpers\Util;
use WDR\Core\Helpers\WC;
use WDR\Core\Models\WP\User;
use WFC\App\Helpers\Common;
use WFC\App\Models\Collections as CollectionModel;
use WFC\App\Models\RuleCollections;

defined( 'ABSPATH' ) || exit;

class Collections {

	/**
	 * Adds the necessary admin scripts and styles.
	 * This method is responsible for enqueueing the styles and scripts required
	 * for the admin section. It checks for the admin privilege and the addon
	 * being accessed before adding the styles and scripts.
	 * @return void
	 */
	public static function addAdminScripts() {
		if ( ! WC::hasAdminPrivilege() ) {
			return;
		}
		$add_on = Input::get( 'addon' );
		if ( $add_on != 'wdr-filter-collections' ) {
			return;
		}


		$suffix = '';
		wp_enqueue_style( WFC_PLUGIN_SLUG . '-main-css', WFC_PLUGIN_URL . 'assets/admin/css/dist/style.css', [], WFC_PLUGIN_VERSION, 'screen' );
		wp_enqueue_style( WFC_PLUGIN_SLUG . '-wfc-font', WFC_PLUGIN_URL . 'assets/admin/css/wfc_fonts' . $suffix . '.css', [], WFC_PLUGIN_VERSION . '&t=' . time() );

		$common_path = WFC_PLUGIN_PATH . 'assets/admin/js/dist';
		$js_files    = Util::getDirFileLists( $common_path );
		foreach ( $js_files as $file ) {
			$path         = str_replace( WFC_PLUGIN_PATH, '', $file );
			$js_file_name = str_replace( $common_path . '/', '', $file );

			if ( $js_file_name == 'main.bundle.js' ) {
				$js_name     = WFC_PLUGIN_SLUG . '-react-ui-' . substr( $js_file_name, 0, - 3 );
				$js_file_url = WFC_PLUGIN_URL . $path;
				//phpcs:ignore WordPress.WP.EnqueuedResourceParameters.NotInFooter
				wp_enqueue_script( $js_name, $js_file_url, [], WFC_PLUGIN_VERSION . '&t=' . time() ); 
			}
		}
	}

	/**
	 * Get a collection list.
	 * @return void
	 */
	public static function gets() {
		if ( ! Common::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}

		$shorting_field = (string) Input::get( 'sorting_field', '' );

		$shorting_field = explode( '_', $shorting_field );
		$order_by       = isset( $shorting_field[0] ) && in_array( $shorting_field[0], [
			'id',
			'title',
		] ) ? $shorting_field[0] : 'id';
		$order_dir      = isset( $shorting_field[1] ) && in_array( $shorting_field[1], [
			'asc',
			'desc'
		] ) ? $shorting_field[1] : 'asc';
		$limit          = (int) Input::get( 'limit', 5 );
		$search         = (string) Input::get( 'search', '' );
		$args           = [
			'search'    => $search,
			'limit'     => $limit,
			'offset'    => (int) Input::get( 'offset', 0 ),
			'order_by'  => $order_by,
			'order_dir' => $order_dir
		];

		$collections      = CollectionModel::gets( $args );
		foreach ( $collections as &$collection ) {
			$collection['created_at']  = ! empty( $collection['created_at'] )
				? WC::beforeDisplayDate( $collection['created_at'], WC::getWpFormat() )
				: 'N/A';
			$collection['modified_at'] = ! empty( $collection['modified_at'] )
				? WC::beforeDisplayDate( $collection['modified_at'], WC::getWpFormat() )
				: 'N/A';
		}
		$collection_count = (int) CollectionModel::getTotalCount( [ 'search' => $search ] );
		wp_send_json_success( [ 'items' => $collections, 'total_count' => $collection_count, 'limit' => $limit ] );
	}

	/**
	 * Get collection.
	 * @return void
	 */
	public static function get() {
		if ( ! Common::isSecurityValid( 'collection-edit-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}


		$id            = (int) Input::get( 'id', 0 );

		$filter_fields = Rules::getFields();

		if ( isset( $filter_fields['all_products'] ) ) {
			unset( $filter_fields['all_products'] );
		}
		if ( isset( $filter_fields['collections'] ) ) {
			unset( $filter_fields['collections'] );
		}

		if ( empty( $id ) ) {
			wp_send_json_success( [ 'filter_fields' => $filter_fields ] );
		}
		$response = CollectionModel::getById( $id );

		if(!empty(self::getCollectionLinkedRules( $id ))) {
			$response['show_rule_notice'] = true;
		}
		if ( ! empty( $response ) ) {
			$response['filters'] = ! empty( $response['filters'] ) ? Rules::addLabel( Util::jsonDecode( $response['filters'], true, false ), 'filters' ) : null;
		}
		$response['filter_fields'] = $filter_fields;

		wp_send_json_success( $response );
	}

	/**
	 * Bulk delete collections.
	 * @return void
	 */
	public static function bulkDelete() {
		if ( ! Common::isSecurityValid( 'collection-list-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		$collection_ids = (string) Input::get( 'ids' );
		$collection_ids = explode( ',', $collection_ids );
		$collection_ids = apply_filters( 'wfc_before_bulk_delete', $collection_ids );
		if ( empty( $collection_ids ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		$delete_failed_collection = [];
		$rule_assigned_list       = [];
		foreach ( $collection_ids as $collection_id ) {
			$collection = CollectionModel::getById( $collection_id );
			if ( empty( $collection ) ) {
				continue;
			}
			// Don't delete collection if it assigned in rules.
			if ( RuleCollections::isRuleHaveCollection( $collection_id ) ) {
				$rule_assigned_list[] = is_array($collection ) && !empty( $collection['title'] ) ? $collection['title']  : '';
				continue;
			}
			if ( ! CollectionModel::deleteById( $collection_id ) ) {
				$delete_failed_collection[] = is_array($collection ) && !empty( $collection['title'] ) ? $collection['title']  : '';
			}
		}
		if ( ! empty( $delete_failed_collection ) ) {
			// translators: First %s will replace a failed delete collection name
			wp_send_json_error( [ 'message' => sprintf( __( 'Following collection delete failed: %1$s', 'wdr-filter-collections' ), implode( ', ', $delete_failed_collection ) ) ] );
		}
		if ( ! empty( $rule_assigned_list ) ) {
			// translators: First %s will replace an assigned in rule collection name
			wp_send_json_error( [ 'message' => sprintf( __( 'The following collection names are configured in the rule: %s', 'wdr-filter-collections' ), implode( ', ', $rule_assigned_list ) ) ] );
		}
		wp_send_json_success( [ 'message' => __( 'Collections deleted successfully', 'wdr-filter-collections' ) ] );
	}

	/**
	 * Save collection.
	 * @return void
	 */
	public static function save() {
		if ( ! Common::isSecurityValid( 'collection-save-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		$filters = Rules::removeLabel( Util::jsonDecode( Input::get( 'filters', null ) ), 'filters' );
		if ( ! empty( $filters ) ) {
			$filters = Rules::getFilterVariations( $filters );
		}
		$relation_type = str_replace('"', '',wp_unslash(  Input::get( 'relation_type', 'and' )));
		//phpcs:ignore WordPress.Security.NonceVerification.Missing
		$title  = !empty($_POST['title']) ? sanitize_text_field( wp_unslash($_POST['title'])) : ''; 
		$data          = [
			'title'         => wp_unslash( apply_filters( 'title_save_pre', $title ) ),
			'filters'       => ! empty( $filters ) ? wp_json_encode( $filters ) : null,
			'type'          => 'filter',
			'relation_type' => in_array( $relation_type, [ 'and', 'or' ] ) ? $relation_type : 'and'
		];

		$validator     = new Validator( $data );
		$validator->labels( [
			'title'         => __( 'This field', 'wdr-filter-collections' ),
			'filters'       => __( 'Filters', 'wdr-filter-collections' ),
			'type'          => __( 'Type', 'wdr-filter-collections' ),
			'relation_type' => __( 'This field', 'wdr-filter-collections' ),
		] );
		$validator->rule('required', 'title')->message(__('{field} is required', 'wdr-filter-collections'));

		if ( ! $validator->validate() ) {
			$field_errors = $validator->errors();
			$field_errors = array_map( function ( $errors ) {
				return current( $errors );
			}, $field_errors );
			wp_send_json_error( [
				'message'     => __( 'Basic validation failed', 'wdr-filter-collections' ),
				'field_error' => $field_errors
			] );
		}
		$id                = (int) Input::get( 'id', 0 );
		$current_user      = (int) User::getCurrentId();
		$current_timestamp = (int) current_time( 'timestamp', true );
		$data              = apply_filters( 'wfc_before_collection_save', $data, $id );

		if ( empty( $id ) ) {
			$data['created_by'] = $current_user;
			$data['created_at'] = $current_timestamp;
			$id                 = CollectionModel::insert( $data );

			if ( $id > 0 ) {
				$data['id']      = $id;
				$data['message'] = __( 'Collection saved successfully!', 'wdr-filter-collections' );;
				wp_send_json_success( $data );
			}
		} else {
			$data['modified_by'] = $current_user;
			$data['modified_at'] = $current_timestamp;
			$result              = CollectionModel::update( $data, [ 'id' => $id ] );
			if ( $result ) {
				$data['message'] = __( 'Collection saved successfully!', 'wdr-filter-collections' );;
				wp_send_json_success( $data );
			}
		}
		wp_send_json_error( [ 'message' => __( 'Collection save failed', 'wdr-filter-collections' ) ] );
	}

	/**
	 * Search product,category,etc.,
	 * @return void
	 */
	public static function fetch() {
		if ( ! Common::isSecurityValid( 'collection-edit-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		$module              = (string) Input::get( 'module', '' );
		$key                 = (string) Input::get( 'key', '' );
		$args                = (array) Input::get( 'args', [] );
		$args['api_request'] = true;
		$args['key']         = $key;

		$handler = Module::getHandler( $module, $key );

		if ( Util::isMethodExists( $handler, 'fetch' ) ) {
			wp_send_json_success( $handler->fetch( $args ) );
		}
		wp_send_json_error( [ 'message' => __( 'Invalid request.', 'wdr-filter-collections' ) ] );
	}

	/**
	 * Validate all filter.
	 * @return void
	 */
	public static function validateFilter() {
		if ( ! Common::isSecurityValid( 'collection-edit-nonce' ) ) {
			wp_send_json_error( [ 'message' => __( 'Basic validation failed', 'wdr-filter-collections' ) ] );
		}
		$filter = Rules::removeSingleLabel( Util::jsonDecode( Input::get( 'filters', null ) ), 'filters' );
		if ( empty( $filter['type'] ) ) {
			wp_send_json_error( [ 'message' => __( 'Invalid rule type', 'wdr-filter-collections' ) ] );
		}
		$errors = Rules::validateSingleFields( $filter );
		if ( empty( $errors ) ) {
			wp_send_json_success();
		}
		wp_send_json_error( [
			'field_error' => $errors,
			'message'     => __( 'Basic validation failed', 'wdr-filter-collections' )
		] );
	}

	/**
	 * Updates the rule collection.
	 * This method is responsible for updating the rule collection based on the provided rule ID and data.
	 * It checks if the rule ID is empty or if the filters data is empty before proceeding with the update.
	 * It then deletes any existing entries in the rule collections table that match the rule ID.
	 * It iterates through the filters and checks if the filter type is "collections" and if the filter value is not empty.
	 * If these conditions are met, it iterates through the collection IDs and inserts a new entry into the rule collections table for each collection ID.
	 *
	 * @param   int    $rule_id  The ID of the rule.
	 * @param   array  $data     The data containing the filters.
	 *
	 * @return void
	 */
	public static function updateRuleCollection( $rule_id, $data ) {

		if ( empty( $rule_id ) ) {
			return;
		}
		if ( empty( $data['filters'] ) ) {
			return;
		}
		$filters = Util::jsonDecode( $data['filters'], true, false );
		RuleCollections::delete( [ 'rule_id' => (int) $rule_id ], [ '%d' ] );
		foreach ( $filters as $filter ) {
			if ( ! empty( $filter['type'] ) && $filter['type'] == 'collections' && ! empty( $filter['value'] ) ) {
				foreach ( $filter['value'] as $collection_id ) {
					if ( ! empty( $collection_id ) ) {
						RuleCollections::insert( [
							'rule_id'       => (int) $rule_id,
							'collection_id' => (int) $collection_id
						], [ '%d', '%d' ] );
					}
				}

			}
		}
	}


	/**
	 * remove the rule collection.
	 * This method is responsible for updating the rule collection based on the provided rule ID and data.
	 * It checks if the rule ID is empty or if the filters data is empty before proceeding with the update.
	 * It then deletes any existing entries in the rule collections table that match the rule ID.
	 * It iterates through the filters and checks if the filter type is "collections" and if the filter value is not empty.
	 * If these conditions are met, it iterates through the collection IDs and inserts a new entry into the rule collections table for each collection ID.
	 *
	 * @param   int    $rule_id  The ID of the rule.
	 * @param   array  $data     The data containing the filters.
	 *
	 * @return array
	 */
	public static function removeRuleCollection( $rule_ids, $data ) {
		if ( empty( $rule_ids ) || !is_array( $rule_ids )  || empty( $data['status'] )) {
			return $rule_ids;
		}
		if($data['status']  == 'trash') {
			foreach ($rule_ids as $rule_id) {
				RuleCollections::delete( [ 'rule_id' => (int) $rule_id ], [ '%d' ] );
			}
		}
		return $rule_ids;
	}

	/**
	 * Get Collection linked Rules (ids)
	 *
	 * @param $collection_id
	 * @return array
	 */
	public static function getCollectionLinkedRules($collection_id)
	{
		$collection_id = intval($collection_id);
		if ($collection_id) {
			$query = "SELECT rule_id FROM {table} WHERE collection_id = {$collection_id}";
			$results = RuleCollections::getResults($query);
			if (is_array($results) && !empty($results)) {
				return array_map(function ($row) { return isset($row->rule_id) ? $row->rule_id : 0; }, $results);
			}
		}
		return [];
	}

	/**
	 * Retrieves the addon page.
	 * This method is responsible for determining the appropriate addon page to retrieve
	 * based on the provided addon.
	 * If the addon is 'wdr-filter-collections', the method
	 * will render the main template.
	 *
	 * @param   string  $addon  The name of the addon.
	 *
	 * @return void
	 */
	public static function getAddonPage( $addon ) {
		if ( $addon == 'wdr-filter-collections' ) {
			Util::renderTemplate( WFC_PLUGIN_PATH . 'App/Views/main.php' );
		}
	}
}
