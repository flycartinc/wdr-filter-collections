// Lazy chunks load from the plugin's dist folder, whatever the site URL (the page script gives it in wfcLocalData).
declare let __webpack_public_path__: string;
__webpack_public_path__ = (window as any).wfcLocalData?.dist_url ?? "";
