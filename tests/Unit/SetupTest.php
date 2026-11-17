<?php

namespace WFC\Tests\Unit;

use PHPUnit\Framework\TestCase;
use WFC\App\Setup;

/** C1 · lifecycle: the slug in wdr_active_addons, the old v2 add-on switched off, the tables made once per schema version. */
class SetupTest extends TestCase {
	protected function setUp(): void {
		wfc_test_reset();
	}

	public function test_activate_registers_the_slug_once_and_keeps_other_addons(): void {
		wfc_test_reset( [ 'options' => [ 'wdr_active_addons' => [ 'translate' ] ] ] );
		Setup::activate();
		Setup::activate();
		$this->assertSame( [ 'translate', 'wdr-filter-collections' ], get_option( 'wdr_active_addons' ) );
	}

	public function test_activate_switches_the_old_v2_addon_off_only_when_it_is_active(): void {
		wfc_test_reset( [ 'options' => [ 'active_plugins' => [ 'wdr-collections/wdr-collections.php' ] ] ] );
		Setup::activate();
		$this->assertSame( [ 'wdr-collections/wdr-collections.php' ], $GLOBALS['wfc_test']['deactivated'] );

		wfc_test_reset( [ 'options' => [ 'active_plugins' => [ 'woocommerce/woocommerce.php' ] ] ] );
		Setup::activate();
		$this->assertSame( [], $GLOBALS['wfc_test']['deactivated'] );
	}

	public function test_deactivate_removes_only_its_slug_and_writes_nothing_when_absent(): void {
		wfc_test_reset( [ 'options' => [ 'wdr_active_addons' => [ 'translate', 'wdr-filter-collections', 'wpml' ] ] ] );
		Setup::deactivate();
		$this->assertSame( [ 'translate', 'wpml' ], get_option( 'wdr_active_addons' ) );

		wfc_test_reset( [ 'options' => [ 'wdr_active_addons' => [ 'translate' ] ] ] );
		Setup::deactivate();
		$this->assertArrayNotHasKey( 'writes', $GLOBALS['wfc_test'] );
	}

	public function test_tables_are_made_once_per_schema_version_never_dropped(): void {
		Setup::maybeCreateTables();
		$queries = $GLOBALS['wfc_test']['queries'];
		$this->assertCount( 2, $queries );
		$this->assertStringContainsString( 'CREATE TABLE wp_wfc_filter_collections', $queries[0] );
		$this->assertStringContainsString( 'PRIMARY KEY  (id)', $queries[0] );
		$this->assertStringContainsString( 'CREATE TABLE wp_wfc_rule_collections', $queries[1] );
		$this->assertStringContainsString( 'UNIQUE KEY rule_collection (rule_id,collection_id)', $queries[1] );
		$this->assertStringContainsString( 'KEY collection_id (collection_id)', $queries[1] );
		$this->assertStringNotContainsString( 'DROP', implode( ' ', $queries ) );
		$this->assertSame( Setup::DB_VERSION, get_option( Setup::DB_VERSION_OPTION ) );

		Setup::maybeCreateTables();
		$this->assertCount( 2, $GLOBALS['wfc_test']['queries'], 'same schema version: no second CREATE' );
	}
}
