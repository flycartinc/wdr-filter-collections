<?php

namespace WFC\Tests\Unit;

use PHPUnit\Framework\TestCase;
use WDR\Core\Models\Custom\RuleModel;
use WFC\App\Route;
use WFC\App\Rules\BuyXGetYCollections;

/**
 * C6 · Buy X Get Y – Collections (concepts 12–14): its Get Y type through Core's options filter, its sub-type object through
 * Pro's, the page-cache answer; Categories' fields with collections; the Get Y items = cart items in a range's collections (the
 * rule filter's own matcher); labels "#id title". Pro only — Free never touches the class.
 * Fake Core handlers: an inner filter row passes when it carries `pass` => true.
 */
class BuyXGetYCollectionsTest extends TestCase {
	private const T = 'wfc_filter_collections';

	protected function setUp(): void {
		wfc_test_reset();
		$cache = new \ReflectionProperty( \WFC\App\Models\Collections::class, 'cache' );
		$cache->setAccessible( true );
		$cache->setValue( null, [] );
		$this->collection( 5, true );
		$this->collection( 6, false );
	}

	/** Collection $id with one inner filter that passes or not. */
	private function collection( int $id, bool $pass ): void {
		$GLOBALS['wfc_test']['rows'][ self::T ][ $id ] = [
			'id' => (string) $id, 'title' => "Col $id", 'relation_type' => 'and', 'filters' => json_encode( [ [ 'type' => 'products', 'pass' => $pass ] ] ),
		];
	}

	public function test_get_y_type_option_in_pro_only(): void {
		$builtin = [ [ 'value' => 'bxgy_all', 'label' => 'All' ] ];
		$options = array_column( Route::addGetYType( $builtin ), null, 'value' );
		$this->assertSame( [ 'bxgy_all', 'bxgy_collection' ], array_keys( $options ), 'added after the built-ins' );
		$this->assertSame( [ 'collections', 'collections' ], [ $options['bxgy_collection']['range_field'], $options['bxgy_collection']['search_key'] ] );
		$this->assertArrayNotHasKey( 'description', $options['bxgy_collection'], 'no help text under the type (user 2026-11-18)' );

		$GLOBALS['wfc_test']['is_pro'] = false;
		$this->assertSame( $builtin, Route::addGetYType( $builtin ), 'Free: not offered' );
	}

	public function test_sub_type_object_only_for_its_type_in_pro(): void {
		$this->assertInstanceOf( BuyXGetYCollections::class, Route::getYTypeObject( null, 'bxgy_collection' ) );
		$this->assertNull( Route::getYTypeObject( null, 'bxgy_other' ), 'another unknown type stays unknown' );
		$taken = new \stdClass();
		$this->assertSame( $taken, Route::getYTypeObject( $taken, 'bxgy_collection' ), 'an object already given is kept' );

		$GLOBALS['wfc_test']['is_pro'] = false;
		$this->assertNull( Route::getYTypeObject( null, 'bxgy_collection' ), 'Free: none' );
	}

	public function test_get_y_items_are_the_products_of_a_ranges_collections(): void {
		$product = new \WC_Product();
		$this->assertTrue( BuyXGetYCollections::isDiscountableProduct( $product, [ 'collections' => [ '6', '5' ] ] ), 'any collection of the range' );
		$this->assertFalse( BuyXGetYCollections::isDiscountableProduct( $product, [ 'collections' => [ '6' ] ] ), 'not in it' );
		$this->assertFalse( BuyXGetYCollections::isDiscountableProduct( $product, [ 'collections' => [ '999' ] ] ), 'a collection that is gone' );
		$this->assertFalse( BuyXGetYCollections::isDiscountableProduct( $product, [] ), 'a range without collections' );
	}

	public function test_page_cache_answers_for_its_type_only(): void {
		$product = new \WC_Product();
		$rule    = function ( string $type, array $ids ) {
			return new RuleModel( [ 'type' => $type, 'ranges' => [ [ 'collections' => [ '6' ] ], [ 'collections' => $ids ] ] ] );
		};
		$this->assertTrue( Route::isGetProduct( false, $rule( 'bxgy_collection', [ '5' ] ), $product ), 'in the second range\'s collection' );
		$this->assertFalse( Route::isGetProduct( false, $rule( 'bxgy_collection', [ '6' ] ), $product ), 'in none' );
		$this->assertFalse( Route::isGetProduct( false, $rule( 'bxgy_other', [ '5' ] ), $product ), 'another type: not ours to answer' );
		$this->assertTrue( Route::isGetProduct( true, $rule( 'bxgy_other', [] ), $product ), 'an earlier yes is kept' );

		$GLOBALS['wfc_test']['is_pro'] = false;
		$this->assertFalse( Route::isGetProduct( false, $rule( 'bxgy_collection', [ '5' ] ), $product ), 'Free: no' );
	}

	public function test_fields_are_categories_with_collections(): void {
		$fields = BuyXGetYCollections::getFields( [ 'ranges' => [ [ 'from' => 2 ], [ 'from' => 4 ] ] ] );
		$this->assertArrayNotHasKey( 'ranges.0.categories', $fields );
		$this->assertSame( [ 'required' => true ], $fields['ranges.1.from'], 'the range bounds as Categories has them' );
		$this->assertSame( [ 'cheapest', 'highest' ], $fields['mode']['options'], 'Cheapest / Highest only (concept 13)' );
		$this->assertTrue( $fields['ranges.0.collections']['is_not_empty'] );
		$this->assertSame( [ 'required' => true, 'integer' => true ], $fields['ranges.1.collections']['sub_validation'] );
	}

	public function test_validation_refuses_a_collection_that_does_not_exist(): void {
		$data = [ 'type' => 'bxgy_collection', 'ranges' => [ [ 'collections' => [ '5' ] ], [ 'collections' => [ '6', '999' ] ] ] ];
		$type = new BuyXGetYCollections();
		$this->assertFalse( $type->validate( $data ) );
		$this->assertSame( [ 'discount_data.ranges.1.collections' ], array_keys( $type->getErrors() ) );

		$data['ranges'][1]['collections'] = [ '6' ];
		$this->assertTrue( ( new BuyXGetYCollections() )->validate( $data ) );

		$GLOBALS['wfc_test']['bxgy_errors'] = [ 'discount_data.ranges.0.collections' ];
		$type = new BuyXGetYCollections();
		$this->assertFalse( $type->validate( [ 'ranges' => [ [ 'collections' => [ '999' ] ] ] ] ) );
		$this->assertSame( 'required', $type->getErrors()['discount_data.ranges.0.collections'], 'the field\'s own error stays' );
	}

	public function test_labels_hash_id_title_and_back(): void {
		$type    = new BuyXGetYCollections();
		$labeled = $type->addLabel( [ 'type' => 'bxgy_collection', 'ranges' => [ [ 'collections' => [ '5', '999' ] ] ] ] );
		$this->assertSame( [ [ 'label' => '#5 Col 5', 'value' => '5' ] ], $labeled['ranges'][0]['collections'], 'a gone collection dropped' );
		$this->assertSame( [ '5' ], $type->removeLabel( $labeled )['ranges'][0]['collections'] );
		$this->assertSame( [ '6' ], $type->removeLabel( [ 'ranges' => [ [ 'collections' => [ '6' ] ] ] ] )['ranges'][0]['collections'], 'bare ids kept' );
		$this->assertSame( [ 'ranges' => 'x' ], $type->removeLabel( [ 'ranges' => 'x' ] ), 'tampered: left for the validation' );
	}
}
