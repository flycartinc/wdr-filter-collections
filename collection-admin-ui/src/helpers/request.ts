import {label, local} from "./local";

export interface Reply<T = any> {
    success: boolean;
    data: T;
}

const TIMEOUT = 30000;

/**
 * POST to admin-ajax (fetch with a timeout, as admin-ui's Request.ts). Never throws: a network, HTTP or parse failure comes back
 * as `{success: false, data: {message}}`. A PHP notice printed before the JSON is skipped (as admin-ui's getJSONData).
 */
const post = async <T>(params: Record<string, string | number>): Promise<Reply<T>> => {
    const body = new FormData();
    Object.entries(params).forEach(([key, value]) => body.append(key, String(value)));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT);
    try {
        const text = await (await fetch(local().ajax_url, {method: "POST", body, signal: controller.signal})).text();
        return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
    } catch {
        return {success: false, data: {message: label("request_failed")} as T};
    } finally {
        clearTimeout(timer);
    }
};

/** The add-on's own actions (`wfc_*`, App/Controllers/Admin/Collections.php). */
export const ajax = <T = any>(action: string, params: Record<string, string | number> = {}) =>
    post<T>({...params, action, wfc_nonce: local().nonce});

/** The filter drawer's search (products, categories, …): Discount Rules' own `wdr_ajax_fetch`. */
export const searchFilterValues = async (type: string, search: string) => {
    const reply = await post<any[]>({action: "wdr_ajax_fetch", wdr_nonce: local().core_nonce, module: "filters", key: type, "args[search]": search});
    return reply.success && Array.isArray(reply.data) ? reply.data : [];
};
