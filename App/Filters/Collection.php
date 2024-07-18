<?php

namespace WFC\App\Filters;

use WDR\Core\Controllers\Admin\Rules;
use WDR\Core\Modules\Filters\BaseFilter;

defined( 'ABSPATH' ) or exit;

class Collection extends BaseFilter {

	/**
	 * Get fields.
	 *
	 * @param   array  $data  Filter data.
	 *
	 * @return array
	 */
	public static function getFields( array $data = [] ): array {
		return [
			'type'   => [
				'label'     => __( 'Type', 'wdr-filter-collections' ),
				'required'  => true,
				'default'   => 'collections',
				'is_hidden' => true,
			],
			'method' => [
				'type'        => 'select',
				'label'       => __( 'Should', 'wdr-filter-collections' ),
				'required'    => true,
				'default'     => 'in_list',
				'options'     => Rules::getFieldOptions( 'method_options' ),
				'extra_class' => "wdr-rbbt-col-span-3",
			],
			'value'  => [
				'type'           => 'select',
				'label'          => __( 'Search Collections', 'wdr-filter-collections' ),
				'placeholder'    => __( 'Search Collections', 'wdr-filter-collections' ),
				'is_searchable'  => true,
				'required'       => true,
				'is_not_empty'   => true,
				'is_multiple'    => true,
				'search_method'  => 'collections',
				'sub_validation' => array(
					'required' => true,
					'integer'  => true
				),
				'default'        => [],
				'extra_class'    => "wdr-rbbt-col-span-9",
			],
		];
	}

	/**
	 * To check if the filter is passed or not.
	 *
	 * @param   array        $data     Filter data.
	 * @param   \WC_Product  $product  Product object.
	 * @param   array        $args     Arguments.
	 *
	 * @return bool
	 */
	function check( array $data, \WC_Product $product, array $args = [] ): bool {
		if ( empty( $data['method'] ) || empty( $data['value'] ) ) {
			return false;
		}

		// Check with selected collection values
		return true;
	}

	/**
	 * Returns data for API.
	 *
	 * @param   array  $args  Arguments to get data.
	 *
	 * @return array
	 */
	function fetch( array $args ): array {
		$data = [];

		// TODO: search selected collection list
		return $data;
	}

	/**
	 * add Label to value.
	 *
	 * @param   array  $data  Filter data.
	 *
	 * @return array
	 */
	public function addLabel( array $data ): array {
		//TODO: add labels
		return $data;
	}

	/**
	 * Remove label from value.
	 *
	 * @param   array  $data  Filter data.
	 *
	 * @return array
	 */
	public function removeLabel( array $data ): array {
		if ( isset( $data['value'] ) ) {
			$data['value'] = array_filter( array_map( function ( $id ) {
				return $id['value'] ?? false;
			}, $data['value'] ) );
		}

		return $data;
	}

	/**
	 * Filter validation.
	 *
	 * @param   array   $data  Filter data.
	 * @param   string  $key   Filter key.
	 *
	 * @return bool
	 */
	function validate( array $data, string $key ): bool {
		return (bool) apply_filters( 'wdr_collections_filter_validate', $this->validateFields( $data, self::getFields(), $key ), $data );
	}
}