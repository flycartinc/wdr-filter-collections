/** What the add-on page gives the app inline (App/Controllers/Admin/Page.php localData). */
export interface LocalData {
    ajax_url: string;
    dist_url: string;
    rules_url: string;
    add_ons_url: string;
    is_pro: boolean;
    plugin_title: string;
    version: string;
    nonce: string;
    labels: Record<string, string>;
}

export const local = (): LocalData => (window as any).wfcLocalData as LocalData;
export const label = (key: string): string => local().labels[key] ?? key;
