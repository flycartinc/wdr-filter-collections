/** What the add-on page gives the app inline (App/Controllers/Admin/Page.php localData). */
export interface LocalData {
    ajax_url: string;
    dist_url: string;
    rules_url: string;
    add_ons_url: string;
    docs_url: string;
    upgrade_url: string;
    is_pro: boolean;
    plugin_title: string;
    version: string;
    nonce: string;
    core_nonce: string;
    labels: Record<string, string>;
}

export const local = (): LocalData => (window as any).wfcLocalData as LocalData;

/** A label; `%s` / `%d` / `%1$s` in it take the values in order (PHP sends the translated sprintf templates). */
export const label = (key: string, ...values: Array<string | number>): string => {
    let next = 0;
    return (local().labels[key] ?? key).replace(/%(?:(\d+)\$)?[sd]/g, (_, position) =>
        String(values[position ? Number(position) - 1 : next++] ?? ""));
};
