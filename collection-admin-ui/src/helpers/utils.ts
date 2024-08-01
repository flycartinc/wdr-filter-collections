import {CollectionsTableHeaderProps} from "@/src/pages/collections.types";

export const isString = (data: any): string => {
    if (typeof data === "string") {
        return data.trim();
    } else {
        return JSON.stringify(data);
    }
}
export const isValidJSON = (jsonString: any): boolean => {
    try {
        JSON.parse(isString(jsonString));
        return true;
    } catch (error) {
        return false;
    }
}
export const getJSONData = (json: any, start: string = "{", end: string = "}") => {
    if (isValidJSON(json)) {
        return JSON.parse(isString(json));
    } else {
        let startIndex = json.indexOf(start);
        let endIndex = json.lastIndexOf(end) + end.length;
        let resSubString = json.substring(startIndex, endIndex);
        if (isValidJSON(resSubString)) {
            return JSON.parse(isString(resSubString));
        }
        return {};
    }
}
export const getFieldValue = (field: string, active: boolean) => {
    let fieldValue: any = {
        status: {
            asc: "status_asc",
            desc: "status_desc"
        },
        title: {
            asc: "title_asc",
            desc: "title_desc"
        }

    }
    return active ? fieldValue[field].asc : fieldValue[field].desc;
}
export const handleSorting = (setOffset: any, active: CollectionsTableHeaderProps["activeSorting"], sorting: CollectionsTableHeaderProps["sorting"], field: string) => {
    setOffset(0)
    active.set(!active.val)
    active.val ? (() => {
        sorting.set(getFieldValue(field, active.val))
    })() : (() => {
        sorting.set(getFieldValue(field, active.val))
    })()
}
export const getBulkActionLabel = (action: string, rules_list: any) => {
    const labels: any = {
        trash: {
            title: rules_list.delete_rules_title,
            desc: rules_list.delete_rules_desc,
            ok: rules_list.delete_rules_ok,
            cancel: rules_list.delete_rules_cancel,
        },
    };
    return labels[action] || {};
};
