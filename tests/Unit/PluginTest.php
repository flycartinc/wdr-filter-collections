<?php

namespace WFC\Tests\Unit;

use PHPUnit\Framework\TestCase;
use WFC\App\Helpers\Plugin;

/** C1 · when the add-on runs (boot) and the reason it gives in wp-admin when it does not. */
class PluginTest extends TestCase {
	private const WC = 'woocommerce/woocommerce.php';
	private const WDR = 'woo-discount-rules/woo-discount-rules.php';
	private const PRO = 'woo-discount-rules-pro/woo-discount-rules-pro.php';

	protected function setUp(): void {
		wfc_test_reset();
		$booted = new \ReflectionProperty( Plugin::class, 'booted' );
		$booted->setAccessible( true );
		$booted->setValue( null, false );
	}

	private function site( array $active, string $wc_version = '11.3.2', string $wp = '7.2' ): void {
		wfc_test_reset( [ 'options' => [ 'active_plugins' => $active, 'woocommerce_version' => $wc_version ], 'wp_version' => $wp ] );
	}

	public function test_the_first_missing_requirement_is_the_reason(): void {
		$this->site( [ self::WC, self::WDR ], '11.3.2', '7.0' );
		$this->assertSame( 'wp', Plugin::failure() );
		$this->site( [ self::WDR ] );
		$this->assertSame( 'wc', Plugin::failure() );
		$this->site( [ self::WC, self::WDR ], '11.2.9' );
		$this->assertSame( 'wc_version', Plugin::failure() );
		// exactly the minimum (WordPress 7.1, WooCommerce 11.3.0) passes: the rest is Discount Rules
		$this->site( [ self::WC, self::WDR ], '11.3.0', '7.1' );
		$this->assertSame( 'wdr_v3', Plugin::failure() );
		$this->site( [ self::WC ] );
		$this->assertSame( 'wdr', Plugin::failure() );
	}

	public function test_free_or_pro_counts_as_discount_rules_and_the_rest_is_v3_mode(): void {
		$this->site( [ self::WC, self::PRO ] );
		$this->assertSame( 'wdr_v3', Plugin::failure() );
		$this->site( [ self::WC, self::WDR ] );
		$this->assertSame( 'wdr_v3', Plugin::failure() );
	}

	public function test_every_reason_names_the_add_on(): void {
		foreach ( [ 'php', 'wp', 'wc', 'wc_version', 'wdr', 'wdr_v3' ] as $reason ) {
			$this->assertStringStartsWith( 'Discount Rules: Collections requires ', Plugin::message( $reason ), $reason );
		}
		$this->assertStringContainsString( 'v3 mode', Plugin::message( 'wdr_v3' ) );
		$this->assertStringContainsString( 'WooCommerce 11.3', Plugin::message( 'wc_version' ) );
		$this->assertStringContainsString( 'WordPress 7.1', Plugin::message( 'wp' ) );
	}

	public function test_boot_runs_once_makes_the_table_and_registers_the_slug(): void {
		$GLOBALS['wfc_test']['is_admin'] = true;
		Plugin::boot();
		Plugin::boot();
		$this->assertTrue( Plugin::isBooted() );
		$this->assertCount( 1, $GLOBALS['wfc_test']['queries'], 'table made once' );
		$this->assertSame( [ 'wdr-filter-collections' ], get_option( 'wdr_active_addons' ) );
		$this->assertCount( 1, $GLOBALS['wfc_test']['actions']['wdr_addons_page'], 'routes added once' );
	}

	public function test_no_notice_once_booted_and_none_outside_wp_admin(): void {
		Plugin::noticeWhenNotBooted();
		$this->assertArrayNotHasKey( 'admin_notices', $GLOBALS['wfc_test']['actions'], 'front end' );
		$GLOBALS['wfc_test']['is_admin'] = true;
		Plugin::boot();
		Plugin::noticeWhenNotBooted();
		$this->assertArrayNotHasKey( 'admin_notices', $GLOBALS['wfc_test']['actions'], 'booted' );
	}
}
