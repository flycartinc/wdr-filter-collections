<?php
// Unit-test bootstrap: no WordPress, no database — the add-on's own logic only. WP functions and the few Discount Rules Core
// classes the add-on extends are stubbed here as tests need them; state lives in $GLOBALS['wfc_test'] (reset per test).

define( 'ABSPATH', sys_get_temp_dir() . '/' );
define( 'WFC_PLUGIN_NAME', 'Discount Rules: Collections' );
define( 'WFC_PLUGIN_VERSION', '2.0.0' );
define( 'WFC_PLUGIN_FILE', __DIR__ . '/../wdr-filter-collections.php' );
define( 'WFC_PLUGIN_PATH', dirname( __DIR__ ) . '/' );
define( 'WFC_PLUGIN_URL', 'http://example.test/wp-content/plugins/wdr-filter-collections/' );
define( 'WFC_REQUIRED_PHP_VERSION', '7.4.0' );
define( 'WFC_REQUIRED_WP_VERSION', '6.0' );
define( 'WFC_REQUIRED_WC_VERSION', '9.0' );

require __DIR__ . '/../vendor/autoload.php';

/** Fresh fake WordPress state. */
function wfc_test_reset( array $state = [] ): void {
	$GLOBALS['wfc_test'] = array_merge( [
		'options'     => [],
		'active'      => [],           // active plugin files
		'wp_version'  => '6.8',
		'is_admin'    => false,
		'deactivated' => [],           // deactivate_plugins() calls
		'queries'     => [],           // BaseModel::executeDatabaseQuery() SQL
		'actions'     => [],
	], $state );
}

wfc_test_reset();

function __( $text, $domain = 'default' ) {
	return $text;
}

function get_option( $name, $default = false ) {
	return array_key_exists( $name, $GLOBALS['wfc_test']['options'] ) ? $GLOBALS['wfc_test']['options'][ $name ] : $default;
}

function update_option( $name, $value ) {
	$GLOBALS['wfc_test']['options'][ $name ] = $value;
	$GLOBALS['wfc_test']['writes'][]         = $name;

	return true;
}

function apply_filters( $tag, $value ) {
	return $value;
}

function add_action( $tag, $callback, $priority = 10, $accepted_args = 1 ) {
	$GLOBALS['wfc_test']['actions'][ $tag ][] = $callback;

	return true;
}

function add_filter( $tag, $callback, $priority = 10, $accepted_args = 1 ) {
	return add_action( $tag, $callback, $priority, $accepted_args );
}

function is_admin() {
	return $GLOBALS['wfc_test']['is_admin'];
}

function is_multisite() {
	return false;
}

function get_site_option( $name, $default = false ) {
	return $default;
}

function get_bloginfo( $show ) {
	return $show === 'version' ? $GLOBALS['wfc_test']['wp_version'] : '';
}

function is_plugin_active( $plugin ) {
	return in_array( $plugin, $GLOBALS['wfc_test']['options']['active_plugins'] ?? [], true );
}

function deactivate_plugins( $plugins ) {
	$GLOBALS['wfc_test']['deactivated'][] = $plugins;
}

function register_activation_hook( $file, $callback ) {
	$GLOBALS['wfc_test']['hooks']['activate'] = $callback;
}

function register_deactivation_hook( $file, $callback ) {
	$GLOBALS['wfc_test']['hooks']['deactivate'] = $callback;
}

// Discount Rules Core: only what the add-on extends
// phpcs:disable
eval( 'namespace WDR\Core\Models\Custom; abstract class BaseModel {
	const TABLE_NAME = "";
	abstract public function create();
	public static function getTableName(): string { return "wp_" . static::TABLE_NAME; }
	protected static function executeDatabaseQuery( string $query ): array {
		$GLOBALS["wfc_test"]["queries"][] = str_replace( "{table}", static::getTableName(), $query );
		return [];
	}
}' );
