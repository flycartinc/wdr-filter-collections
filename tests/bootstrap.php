<?php
// Unit-test bootstrap: no WordPress, no database — the add-on's own logic only. WP functions and the few Discount Rules Core
// classes the add-on extends are stubbed here as tests need them; state lives in $GLOBALS['wfc_test'] (reset per test).

define( 'ABSPATH', sys_get_temp_dir() . '/' );
define( 'ARRAY_A', 'ARRAY_A' );
define( 'OBJECT', 'OBJECT' );
define( 'WFC_PLUGIN_NAME', 'Discount Rules: Collections' );
define( 'WFC_PLUGIN_VERSION', '3.0.0' );
define( 'WFC_PLUGIN_FILE', __DIR__ . '/../wdr-filter-collections.php' );
define( 'WFC_PLUGIN_PATH', dirname( __DIR__ ) . '/' );
define( 'WFC_PLUGIN_URL', 'http://example.test/wp-content/plugins/wdr-filter-collections/' );
// WordPress and WooCommerce as wdr-filter-collections.php (v3's minimum). PHP stays at 7.4.0: the suite runs on PHP 7.4 CLI, and the
// real 8.1.0 would make every failure() 'php'.
define( 'WFC_REQUIRED_PHP_VERSION', '7.4.0' );
define( 'WFC_REQUIRED_WP_VERSION', '7.1' );
define( 'WFC_REQUIRED_WC_VERSION', '11.3' );

require __DIR__ . '/../vendor/autoload.php';

/** Fresh fake WordPress state. */
function wfc_test_reset( array $state = [] ): void {
	$GLOBALS['wfc_test'] = array_merge( [
		'options'     => [],
		'active'      => [],           // active plugin files
		'wp_version'  => '7.2',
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

// every call lands in $GLOBALS['wfc_test']['done'] ([ tag, args ]); nothing runs
function do_action( $tag, ...$args ) {
	$GLOBALS['wfc_test']['done'][] = [ $tag, $args ];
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

function wp_json_encode( $data ) {
	return json_encode( $data );
}

function wp_strip_all_tags( $text ) {
	return trim( strip_tags( $text ) );
}

function plugin_basename( $file ) {
	$file = realpath( $file ) ?: $file;

	return basename( dirname( $file ) ) . '/' . basename( $file );
}

// Discount Rules Core: only what the add-on uses. BaseModel answers reads from $GLOBALS['wfc_test']['rows'][<table>] (id => row).
// phpcs:disable
eval( 'namespace WDR\Core\Models\Custom; abstract class BaseModel {
	const TABLE_NAME = "";
	abstract public function create();
	public static function getTableName(): string { return "wp_" . static::TABLE_NAME; }
	protected static function executeDatabaseQuery( string $query ): array {
		$GLOBALS["wfc_test"]["queries"][] = str_replace( "{table}", static::getTableName(), $query );
		return [];
	}
	public static function getRow( string $query, array $values = [], string $output = "OBJECT" ) {
		$GLOBALS["wfc_test"]["reads"] = ( $GLOBALS["wfc_test"]["reads"] ?? 0 ) + 1;
		return $GLOBALS["wfc_test"]["rows"][ static::TABLE_NAME ][ $values[0] ] ?? null;
	}
	public static function getResults( string $query, array $values = [], string $output = "OBJECT" ) {
		return array_values( $GLOBALS["wfc_test"]["rows"][ static::TABLE_NAME ] ?? [] );
	}
}
class AdminRule extends BaseModel { const TABLE_NAME = "wdr_discount_rules"; public function create() {} }' );

// Core's filter handlers: a fake one passes when the filter row says `pass` => true
eval( 'namespace WDR\Core\Helpers; class Module {
	public static function getHandler( $type, $key ) {
		return in_array( $key, [ "missing" ], true ) ? null : new class { public function check( $filter, $product, $args = [] ) { return ! empty( $filter["pass"] ); } };
	}
}' );
eval( 'namespace WDR\Core\Modules\Filters; abstract class BaseFilter {
	protected function validateFields( array $data, array $fields, string $key ): bool { return true; }
}' );
eval( 'namespace WDR\Core\Controllers\Admin; class Rules {
	public static function getFieldOptions( $key = "" ) { return []; }
	public static function getFields( $type = "filters" ) { return [ "products" => [], "product_category" => [], "all_products" => [], "collections" => [] ]; }
	public static function validateSingleFields( array $data, $type = "filters" ) { return empty( $data["value"] ) ? [ "value" => "required" ] : []; }
}' );
if ( ! class_exists( 'WC_Product' ) ) {
	eval( 'class WC_Product {}' );
}

// Pro or Free: $GLOBALS['wfc_test']['is_pro'] (Pro unless a test says otherwise)
eval( 'namespace WDR\Core\Helpers; class Util {
	public static function isPro(): bool { return $GLOBALS["wfc_test"]["is_pro"] ?? true; }
}' );
eval( 'namespace WDR\Core\Models\Custom; class RuleModel {
	private $discount_data;
	public function __construct( array $discount_data = [] ) { $this->discount_data = $discount_data; }
	public function getDiscountData(): array { return $this->discount_data; }
}' );

// Pro's Buy X Get Y pieces Buy X Get Y – Collections stands on: Categories' fields (a range's bounds + its categories), the shared
// trait (its errors; validateFields() fails a field listed in $GLOBALS['wfc_test']['bxgy_errors']), the sub-type interface
eval( 'namespace WDR\Pro\Modules\Rules\BuyXGetYTypes; interface BuyXGetYTypeInterface {}
class BuyXGetYCategories {
	public static function getFields( array $data ): array {
		$fields = [ "type" => [ "required" => true ], "mode" => [ "options" => [ "cheapest", "highest" ] ] ];
		foreach ( (array) ( $data["ranges"] ?? [] ) as $key => $range ) {
			$fields[ "ranges.$key.from" ]       = [ "required" => true ];
			$fields[ "ranges.$key.categories" ] = [ "required" => true, "is_valid_category" => true ];
		}
		return $fields;
	}
}' );
eval( 'namespace WDR\Pro\Modules\Rules\BuyXGetYTraits; trait BuyXGetYCommon {
	private $errors = [];
	public function getErrors(): array { return $this->errors; }
	public function setError( $key, $value ) { $this->errors[ $key ] = $value; }
	protected function validateFields( array $data, array $fields ): bool {
		$GLOBALS["wfc_test"]["validated_fields"] = $fields;
		foreach ( (array) ( $GLOBALS["wfc_test"]["bxgy_errors"] ?? [] ) as $field ) { $this->setError( $field, "required" ); }
		return empty( $GLOBALS["wfc_test"]["bxgy_errors"] );
	}
}' );
