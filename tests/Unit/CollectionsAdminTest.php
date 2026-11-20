<?php

namespace WFC\Tests\Unit;

use PHPUnit\Framework\TestCase;
use WFC\App\Controllers\Admin\Collections as Admin;
use WFC\App\Models\Collections;

/** C2 · save validation (concept 5) and "which rules use a collection" read from the rules table (concepts 6, 7, 11). */
class CollectionsAdminTest extends TestCase {
	protected function setUp(): void {
		wfc_test_reset();
	}

	private function errors( string $title, array $filters ): array {
		return Admin::validate( [ 'title' => $title, 'relation_type' => 'and', 'filters' => $filters ] );
	}

	public function test_title_required_plain_text_at_most_255(): void {
		$ok = [ [ 'type' => 'products', 'method' => 'in_list', 'value' => [ '1' ] ] ];
		$this->assertSame( [], $this->errors( 'Summer', $ok ) );
		$this->assertArrayHasKey( 'title', $this->errors( '', $ok ) );
		$this->assertArrayHasKey( 'title', $this->errors( 'Summer <b>sale</b>', $ok ), 'HTML refused, not stripped (v2 V04)' );
		$this->assertArrayHasKey( 'title', $this->errors( str_repeat( 'x', 256 ), $ok ) );
		$this->assertSame( [], $this->errors( str_repeat( 'é', 255 ), $ok ), '255 characters, not bytes' );
	}

	public function test_at_least_one_filter_each_valid_and_allowed_inside_a_collection(): void {
		$this->assertArrayHasKey( 'filters', $this->errors( 'T', [] ) );
		$errors = $this->errors( 'T', [
			[ 'type' => 'products', 'method' => 'in_list', 'value' => [] ],
			[ 'type' => 'all_products' ],
			[ 'type' => 'collections', 'method' => 'in_list', 'value' => [ '1' ] ],
			[ 'type' => 'no_such_filter', 'value' => [ '1' ] ],
		] );
		$this->assertSame( [ 'filters.0.value', 'filters.1.type', 'filters.2.type', 'filters.3.type' ], array_keys( $errors ) );
	}

	public function test_ids_a_rule_names_from_its_filters_and_its_bxgy_ranges(): void {
		$rule = [
			'filters'       => json_encode( [ [ 'type' => 'collections', 'value' => [ '3', '5' ] ], [ 'type' => 'products', 'value' => [ '9' ] ] ] ),
			'discount_data' => json_encode( [ 'type' => 'bxgy_collection', 'ranges' => [ [ 'collections' => [ '5', '7' ] ], [ 'collections' => [ '8' ] ] ] ] ),
		];
		$this->assertSame( [ 3, 5, 7, 8 ], Collections::idsInRule( $rule ) );
		$this->assertSame( [], Collections::idsInRule( [ 'filters' => json_encode( [ [ 'type' => 'products', 'value' => [ '3' ] ] ] ), 'discount_data' => '' ] ) );
	}

	public function test_used_by_lists_only_the_rules_naming_the_collection(): void {
		$GLOBALS['wfc_test']['rows']['wdr_discount_rules'] = [
			1 => [ 'id' => '1', 'title' => 'Filter rule', 'filters' => json_encode( [ [ 'type' => 'collections', 'value' => [ '4' ] ] ] ), 'discount_data' => '' ],
			2 => [ 'id' => '2', 'title' => 'BXGY rule', 'filters' => '[]', 'discount_data' => json_encode( [ 'type' => 'bxgy_collection', 'ranges' => [ [ 'collections' => [ '4' ] ] ] ] ) ],
			3 => [ 'id' => '3', 'title' => 'Other', 'filters' => json_encode( [ [ 'type' => 'collections', 'value' => [ '6' ] ] ] ), 'discount_data' => '' ],
		];
		$this->assertSame( [ [ 'id' => 1, 'title' => 'Filter rule' ], [ 'id' => 2, 'title' => 'BXGY rule' ] ], Collections::usedBy( 4 ) );
		$this->assertSame( [], Collections::usedBy( 5 ) );
	}

	public function test_a_changed_collection_saves_every_rule_using_it_again_for_the_sale_page(): void {
		$GLOBALS['wfc_test']['rows']['wdr_discount_rules'] = [
			1 => [ 'id' => '1', 'title' => 'Filter rule', 'filters' => json_encode( [ [ 'type' => 'collections', 'value' => [ '4' ] ] ] ), 'discount_data' => '' ],
			2 => [ 'id' => '2', 'title' => 'BXGY rule', 'filters' => '[]', 'discount_data' => json_encode( [ 'type' => 'bxgy_collection', 'ranges' => [ [ 'collections' => [ '4' ] ] ] ] ) ],
			3 => [ 'id' => '3', 'title' => 'Other', 'filters' => json_encode( [ [ 'type' => 'collections', 'value' => [ '6' ] ] ] ), 'discount_data' => '' ],
		];
		Collections::reseedRules( 4 );
		$this->assertSame( [ [ 'wdr_rule_saved', [ 1 ] ], [ 'wdr_rule_saved', [ 2 ] ] ], $GLOBALS['wfc_test']['done'] );
	}
}
