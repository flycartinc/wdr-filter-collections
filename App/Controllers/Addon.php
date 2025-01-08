<?php

namespace WFC\App\Controllers;


use WDR\Core\Helpers\Util;

defined( 'ABSPATH' ) || exit;


class Addon {
	/**
	 * Adds a filter to the provided array.
	 * If the provided array is not an array or if it already contains a 'collections' key,
	 * the original array is returned as is.
	 * If the provided array is not empty but does not have a 'collections' key,
	 * a 'collections' key is added to the array with a default label and description.
	 * If the application is running in the pro version, a 'handler' key is also added to the 'collections' sub-array.
	 *
	 * @param   array  $filters  The array to add the filter to.
	 *
	 * @return array The modified or original array.
	 */
	public static function addFilter( $filters ) {
		if ( ! is_array( $filters ) || ! empty( $filters['collections'] ) ) {
			return $filters;
		}
		if ( ! empty( $filters ) && ! isset( $filters['collections'] ) ) {
			$filters['collections'] = [
				'label'       => __( 'Collection Filter', 'wdr-filter-collections' ),
				'description' => __( 'Collection of filters', 'wdr-filter-collections' ),
			];
			if ( Util::isPro() ) {
				$filters['collections']['handler'] = '\WFC\App\Filters\Collection';
			}
		}

		return $filters;
	}

	/**
	 * Adds an add-on to the provided array.
	 * If the 'wdr-filter-collections' add-on is not present in the array,
	 * it is added with default values for various properties.
	 *
	 * @param   array  $add_ons  The array to add the add-on to.
	 *
	 * @return array The modified or original array.
	 */
	public static function addAddonList( $add_ons ) {
		if ( empty( $add_ons['wdr-filter-collections'] ) ) {
			$add_ons['wdr-filter-collections'] = [
				'name'         => 'Collection Filter',
				'label'        => 'Collection Filter',
				'author'       => 'Flycart',
				'version'      => '1.0.0',
				'description'  => 'Collection Filter',
				'icon_url'     => '',
				'addon_url'    => '',
				'download_url' => '',
				'plugin_file'  => 'wdr-filter-collections/wdr-filter-collections.php',
				'page_url'     => '{addon_page}',
				'settings_url' => '',
				'requires'     => [
					'wp'       => '',
					'wc'       => '',
					'wdr_core' => '',
					'wdr_pro'  => '',
				],
				'dependencies' => [],
				'is_pro'       => true,
				'is_external'  => true,
			];
		}

		return $add_ons;
	}
}