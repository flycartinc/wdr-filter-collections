<?php

namespace WFC\App\Rules;

use WDR\Pro\Modules\Rules\BuyXGetYTraits\BuyXGetYCommon;
use WDR\Pro\Modules\Rules\BuyXGetYTypes\BuyXGetYCategories;
use WDR\Pro\Modules\Rules\BuyXGetYTypes\BuyXGetYTypeInterface;
use WFC\App\Filters\Collection;
use WFC\App\Models\Collections;

defined( 'ABSPATH' ) || exit;

/**
 * Buy X Get Y – Collections (`bxgy_collection`, v2's value): a range's Get Y items are the cart items in any of its collections,
 * matched as the rule filter matches them (Filters\Collection::matches); Cheapest / Highest only (a collection names no product
 * to add); the rest is Discount Rules' own Buy X Get Y (BuyXGetYCommon). Uses Pro's trait, so only Pro may load it — Pro's
 * BuyXGetY asks for it through `wdr_buy_x_get_y_sub_type_object` (Route::getYTypeObject). The trait calls isDiscountableProduct()
 * with `self::`, so this class's own one decides the Get Y items.
 */
class BuyXGetYCollections implements BuyXGetYTypeInterface {
	use BuyXGetYCommon;

	const TYPE = 'bxgy_collection';

	public static function getSubType(): string {
		return self::TYPE;
	}

	/** Categories' fields (count, Cheapest / Highest, ranges and their bounds, Get qty / type / value), collections for categories. */
	public static function getFields( array $data ): array {
		$fields = [];
		foreach ( BuyXGetYCategories::getFields( $data ) as $key => $rules ) {
			if ( preg_match( '/^(ranges\.[^.]+)\.categories$/', $key, $match ) ) {
				$fields[ $match[1] . '.collections' ] = [
					'required'       => true,
					'is_multiple'    => true,
					'is_duplicate'   => true,
					'is_not_empty'   => true,
					'sub_validation' => [ 'required' => true, 'integer' => true ],
				];
			} else {
				$fields[ $key ] = $rules;
			}
		}

		return $fields;
	}

	public function validate( array $data ): bool {
		$valid = $this->validateFields( $data, self::getFields( $data ) );
		// an id with no collection (tampered, or deleted meanwhile) is refused, as Categories refuses an unknown category
		foreach ( (array) ( $data['ranges'] ?? [] ) as $key => $range ) {
			$field = "discount_data.ranges.$key.collections";
			if ( isset( $this->errors[ $field ] ) || ! is_array( $range['collections'] ?? null ) ) {
				continue;
			}
			foreach ( $range['collections'] as $id ) {
				if ( ! Collections::find( (int) $id ) ) {
					$this->setError( $field, __( 'This collection does not exist.', 'wdr-filter-collections' ) );
					$valid = false;
					break;
				}
			}
		}

		return (bool) apply_filters( 'wfc_buy_x_get_y_collections_validate', $valid, $data );
	}

	public static function isDiscountableProduct( \WC_Product $product, array $range, array $cart_item = [] ): bool {
		foreach ( (array) ( $range['collections'] ?? [] ) as $id ) {
			if ( Collection::matches( Collections::find( (int) $id ), $product ) ) {
				return true;
			}
		}

		return false;
	}

	public function addLabel( array $data ): array {
		foreach ( (array) ( $data['ranges'] ?? [] ) as $key => $range ) {
			if ( ! empty( $range['collections'] ) && is_array( $range['collections'] ) ) {
				$data['ranges'][ $key ]['collections'] = Collection::options( $range['collections'] );
			}
		}

		return $data;
	}

	/** Runs before the validation: tampered ranges (a string, a string list) are left for it to refuse. */
	public function removeLabel( array $data ): array {
		if ( ! empty( $data['ranges'] ) && is_array( $data['ranges'] ) ) {
			foreach ( $data['ranges'] as $key => $range ) {
				if ( ! empty( $range['collections'] ) && is_array( $range['collections'] ) ) {
					$data['ranges'][ $key ]['collections'] = Collection::ids( $range['collections'] );
				}
			}
		}

		return $data;
	}
}
