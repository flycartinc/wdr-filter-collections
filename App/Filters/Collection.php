<?php

namespace WFC\App\Filters;

use WDR\Core\Controllers\Admin\Rules;
use WDR\Core\Helpers\Module;
use WDR\Core\Modules\Filters\BaseFilter;
use WFC\App\Models\Collections;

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
		$return_status = [];
		foreach ( $data['value'] as $collection_id ) {
			$collection_status = false;
			$collection        = Collections::getById( $collection_id );

			if ( ! empty( $collection ) && $collection['id'] == $collection_id ) {
				$relation_ship     = ! empty( $collection['relation_type'] ) ? $collection['relation_type'] : 'and';
				$collection_status = ( $relation_ship == 'and' );

				foreach ( self::getFilters( $collection ) as $filter ) {
					if ( empty( $filter['type'] ) ) {
						continue;
					}
					$handler = Module::getHandler( 'filters', $filter['type'] );
					if (!empty($data['method']) && $data['method'] == 'not_in_list') {
						$filter['method'] = 'not_in_list';
					}

					if ( $handler && $handler->check( $filter, $product, $args ) ) {
						if ( $relation_ship == 'or' ) {
							$collection_status = true;
							break;
						}
					} else {
						if ( $relation_ship == 'and' ) {
							$collection_status = false;
							break;
						}
					}
				}
			}
			$return_status [] = $collection_status;
		}
		// Check with selected collection values
		return in_array( true,($return_status),true);
	}

	protected static function getFilters( $collection ) {
		if ( ! is_array( $collection ) || empty( $collection['filters'] ) ) {
			return [];
		}

		return is_string( $collection['filters'] ) ? json_decode( $collection['filters'], true ) : [];
	}

	/**
	 * Returns data for API.
	 *
	 * @param   array  $args  Arguments to get data.
	 *
	 * @return array
	 */
	function fetch( array $args ): array {
		$data    = [];
		$default = [ 'search' => '', 'limit' => 20 ];
		$args    = wp_parse_args( $args, $default );
		foreach ( Collections::gets( $args ) as $collection ) {
			if ( isset( $collection['id'] ) && $collection['id'] > 0 ) {
				$data[] = [
					'label' => $collection['title'],
					'value' => $collection['id'],
				];
			}
		}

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
		if ( is_array( $data['value'] ) && ! empty( $data['value'] ) ) {
			$data['value'] = array_filter( array_map( function ( $id ) {
				if ( $id <= 0 ) {
					return false;
				}
				$collection = Collections::getById( $id );
				if ( isset( $collection['id'] ) && $collection['id'] > 0 ) {
					$data['label'] = ! empty( $collection['title'] ) ? $collection['title'] : '';
					$data['value'] = $id;

					return $data;
				}

				return false;
			}, $data['value'] ) );
		}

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