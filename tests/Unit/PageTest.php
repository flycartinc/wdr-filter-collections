<?php

namespace WFC\Tests\Unit;

use PHPUnit\Framework\TestCase;
use WFC\App\Controllers\Admin\Page;

/** C3 · the app's texts come from PHP (translatable): every `label("key")` the React app reads has a label. */
class PageTest extends TestCase {
	public function test_every_label_the_app_reads_is_sent(): void {
		$method = new \ReflectionMethod( Page::class, 'labels' );
		$method->setAccessible( true );
		$labels = $method->invoke( null );

		$used = [];
		$files = new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( WFC_PLUGIN_PATH . 'collection-admin-ui/src' ) );
		foreach ( $files as $file ) {
			if ( preg_match( '/\.tsx?$/', $file->getFilename() ) ) {
				preg_match_all( '/\blabel\("([a-z_]+)"/', (string) file_get_contents( $file->getPathname() ), $matches );
				$used = array_merge( $used, $matches[1] );
			}
		}
		$used = array_unique( $used );

		$this->assertNotEmpty( $used );
		$this->assertSame( [], array_values( array_diff( $used, array_keys( $labels ) ) ), 'labels the app reads but PHP does not send' );
	}

	/** The add-on's card goes over the remote list's entry under the same slug: one card, the list's icon / link / requirements kept. */
	public function test_addon_entry_keeps_the_remote_list_fields(): void {
		$remote = [
			'name'      => 'Collections',
			'version'   => '1.0.0',
			'icon_url'  => 'https://static.flycart.net/discount_rule/icons-v3/wdr-collections.png',
			'addon_url' => 'https://www.flycart.org/discount-rules-add-ons',
			'requires'  => [ 'wp' => '7.1', 'wc' => '11.3', 'wdr_core' => '3.0', 'wdr_pro' => '3.0' ],
		];
		$other  = [ 'name' => 'Translation' ];

		$addons = Page::addonEntry( [ 'translate' => $other, 'wdr-filter-collections' => $remote ] );

		$this->assertSame( [ 'translate', 'wdr-filter-collections' ], array_keys( $addons ) );
		$this->assertSame( $other, $addons['translate'] );
		$entry = $addons['wdr-filter-collections'];
		$this->assertSame( $remote['icon_url'], $entry['icon_url'] );
		$this->assertSame( $remote['addon_url'], $entry['addon_url'] );
		$this->assertSame( $remote['requires'], $entry['requires'] );
		$this->assertSame( WFC_PLUGIN_VERSION, $entry['version'] );
		$this->assertSame( 'Features', $entry['label'] );
		$this->assertSame( 'wdr-filter-collections/wdr-filter-collections.php', $entry['plugin_file'] );
		$this->assertSame( '{addon_page}', $entry['page_url'] );
	}

	/** No remote list (offline, or the request failed): the add-on's own card still shows. */
	public function test_addon_entry_without_a_remote_list(): void {
		$entry = Page::addonEntry( [] )['wdr-filter-collections'];

		$this->assertSame( 'Collections', $entry['name'] );
		$this->assertArrayNotHasKey( 'icon_url', $entry );
		$this->assertTrue( $entry['is_external'] );
	}
}
