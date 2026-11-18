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
}
