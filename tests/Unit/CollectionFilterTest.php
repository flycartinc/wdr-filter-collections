<?php

namespace WFC\Tests\Unit;

use PHPUnit\Framework\TestCase;
use WFC\App\Filters\Collection;

/**
 * C2 · the rule filter "Collections" (concepts 9–10, v2 baseline V10): any selected collection; Match All / Any inside; In list /
 * Not in list; a missing collection matches nothing; collections and All products never count inside a collection.
 * Fake Core handlers: an inner filter row passes when it carries `pass` => true.
 */
class CollectionFilterTest extends TestCase {
	private const T = 'wfc_filter_collections';

	protected function setUp(): void {
		wfc_test_reset();
		$cache = new \ReflectionProperty( \WFC\App\Models\Collections::class, 'cache' );
		$cache->setAccessible( true );
		$cache->setValue( null, [] );
	}

	private function collection( int $id, string $relation, array $passes ): void {
		$filters = array_map( function ( $pass ) {
			return is_string( $pass ) ? [ 'type' => $pass, 'pass' => true ] : [ 'type' => 'products', 'pass' => $pass ];
		}, $passes );
		$GLOBALS['wfc_test']['rows'][ self::T ][ $id ] = [ 'id' => (string) $id, 'title' => "C$id", 'relation_type' => $relation, 'filters' => json_encode( $filters ) ];
	}

	private function check( string $method, array $ids ): bool {
		return ( new Collection() )->check( [ 'type' => 'collections', 'method' => $method, 'value' => array_map( 'strval', $ids ) ], new \WC_Product() );
	}

	public function test_match_all_needs_every_inner_filter_match_any_one(): void {
		$this->collection( 1, 'and', [ true, false ] );
		$this->collection( 2, 'or', [ true, false ] );
		$this->collection( 3, 'and', [ true, true ] );
		$this->assertFalse( $this->check( 'in_list', [ 1 ] ), 'all: one fails' );
		$this->assertTrue( $this->check( 'in_list', [ 2 ] ), 'any: one passes' );
		$this->assertTrue( $this->check( 'in_list', [ 3 ] ), 'all: both pass' );
	}

	public function test_any_selected_collection_is_enough_and_not_in_list_is_the_opposite(): void {
		$this->collection( 1, 'and', [ false ] );
		$this->collection( 2, 'and', [ true ] );
		$this->assertTrue( $this->check( 'in_list', [ 1, 2 ] ) );
		$this->assertFalse( $this->check( 'not_in_list', [ 1, 2 ] ) );
		$this->assertTrue( $this->check( 'not_in_list', [ 1 ] ) );
	}

	public function test_a_missing_or_empty_collection_matches_nothing(): void {
		$this->collection( 4, 'or', [] );
		$this->assertFalse( $this->check( 'in_list', [ 999 ] ), 'never existed / deleted: v3 reads it live' );
		$this->assertFalse( $this->check( 'in_list', [ 4 ] ), 'no filters' );
		$this->assertTrue( $this->check( 'not_in_list', [ 999 ] ) );
	}

	public function test_collections_and_all_products_inside_a_collection_are_ignored(): void {
		$this->collection( 5, 'or', [ 'collections', 'all_products' ] );
		$this->collection( 6, 'and', [ true, 'all_products' ] );
		$this->assertFalse( $this->check( 'in_list', [ 5 ] ), 'only ignored types: nothing to match' );
		$this->assertTrue( $this->check( 'in_list', [ 6 ] ), 'the ignored one does not fail Match All' );
	}

	public function test_an_inner_filter_type_without_a_handler_fails(): void {
		$GLOBALS['wfc_test']['rows'][ self::T ][7] = [ 'id' => '7', 'title' => 'C7', 'relation_type' => 'and', 'filters' => json_encode( [ [ 'type' => 'missing', 'pass' => true ] ] ) ];
		$this->assertFalse( $this->check( 'in_list', [ 7 ] ) );
	}

	public function test_a_collection_is_read_once_per_request(): void {
		$this->collection( 8, 'and', [ true ] );
		$this->check( 'in_list', [ 8 ] );
		$this->check( 'in_list', [ 8 ] );
		$this->check( 'in_list', [ 8 ] );
		$this->assertSame( 1, $GLOBALS['wfc_test']['reads'] );
	}

	public function test_labels_are_hash_id_title_and_come_off_again(): void {
		$this->collection( 9, 'and', [ true ] );
		$filter  = [ 'type' => 'collections', 'method' => 'in_list', 'value' => [ '9', '999' ] ];
		$labeled = ( new Collection() )->addLabel( $filter );
		$this->assertSame( [ [ 'label' => '#9 C9', 'value' => '9' ] ], $labeled['value'], 'a deleted one drops out' );
		$this->assertSame( [ '9' ], ( new Collection() )->removeLabel( $labeled )['value'] );
	}
}
