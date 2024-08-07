<?php

namespace WFC\App\Helpers;

use WDR\Core\Helpers\Input;
use WDR\Core\Helpers\WC;

defined( 'ABSPATH' ) or exit;

class Common {
	public static function isSecurityValid( string $nonce_name = '' ): bool {
		$wdr_nonce = Input::get( 'wfc_nonce', '' );
		if ( ! WC::hasAdminPrivilege() || ! WC::verifyNonce( $wdr_nonce, $nonce_name ) ) {
			return false;
		}

		return true;
	}
	
}