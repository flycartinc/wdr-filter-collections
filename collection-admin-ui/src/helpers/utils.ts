import {CollectionsTableHeaderProps} from "@/src/pages/collections.types";
import {Option} from "@/src/components/common/common.types";
import {GroupedOption} from "@/src/components/common/SelectField";
import {PostRequest} from "@/src/helpers/Request";
import {toast} from 'sonner';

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


export const validateNumber = (targetValue: any, isAllowFractionalNumber: boolean = true) => {
    // Allow digits and a single dot for fractional numbers
    let value = isAllowFractionalNumber ? targetValue.toString().replace(/[^\d.]/g, '') : targetValue.toString().replace(/[^0-9]/g, '').replace(/(\..*?)\..*/g, '$1');
    // Ensure there is at most one dot
    const dotIndex = value.indexOf('.');
    if (dotIndex !== -1) {
        value = value.slice(0, dotIndex + 1) + value.slice(dotIndex + 1).replace(/\./g, '');
    }

    // Limit the length to 8 characters, including the dot if present
    return value.slice(0, 8);
}

export const getFilterSearchValueOptions = async (method: string, searchedText: string, nonce: string, module: string) => {
    let params: any = {
        wfc_nonce: nonce,
        action: "wfc_ajax_fetch",
        module,
        key: method,
        'args[search]': searchedText,
    }

    let res = await PostRequest(params);
    let resJSON = getJSONData(res?.data);
    if (resJSON.success) {
        return resJSON.data;
    } else if (resJSON.success === false) {

    }
}

export const getFilterLoadOptions = (value: string, searchType: string, nonce: string, module: string, setSearchValue: React.Dispatch<React.SetStateAction<string>>) => {
    setSearchValue(value);
    return getFilterSearchValueOptions(searchType, value, nonce, module)
}

export const getWithoutHiddenFields = (fields: any) => {
    let filteredFields: any = {};
    if (fields) {
        Object.keys(fields).map((field: string) => {
            if (!fields[field].hasOwnProperty("is_hidden")) filteredFields[field] = fields[field];
        })
    }
    return filteredFields;
}

export const getFilterFields = (allFields: any, type: string) => {
    return getWithoutHiddenFields(allFields[type]?.fields);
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
export const getBulkActionLabel = (action: string, collections_list: any) => {
    const labels: any = {
        trash: {
            title: collections_list.delete_collections_title,
            desc: collections_list.delete_collections_desc,
            ok: collections_list.delete_collections_ok,
            cancel: collections_list.delete_collections_cancel,
        },
    };
    return labels[action] || {};
};

export const isJSONParsable = (data: any): boolean => {
    try {
        JSON.parse(data);
    } catch (e) {
        return false;
    }
    return true;
}

export const processField = (data: any, field: string) => {
    if (["[]", {}, [], "{}", null, "null"].includes(data[field])) {
        data[field] = [];
    }

    if (isJSONParsable(data[field])) {
        data[field] = JSON.parse(data[field]);
    }
}

export const getErrorList = (jsonData: any, setErrorList: (list: string[]) => void, isSuccessMessage: boolean = false) => {

    /* ------------------------new modal ----------------- */
    Object.keys(jsonData).map((key: string) => {
        let errorList: string[] = [];
        if (key === "field_error") {
            Object.entries(jsonData[key]).map((data) => {
                errorList.push(data[0]);

            })
            setErrorList(errorList)
        }
        if (key === "message") {
            //alert(jsonData[key]);
        }
    })
}

export const getErrorMessage = (errors: any, filedName: string) => {
    let error_message;
    Object.keys(errors).map((key: string) => {
        if (key === "field_error") {
            Object.keys(errors[key]).map((field_key: string) => {
                if (filedName == field_key) {
                    // let error_shift = [...errors[key][field_key]];
                    error_message = errors[key][field_key];
                }
            })
        }
    });
    return error_message;
};

export interface Filter {
    type: string;
    method?: string;
    value?: string[] | Option[];
}


export const getValueFromOptions = (value: any, options: any, isGrouped: boolean, isMulti: boolean) => {
    if (options) {
        if (isGrouped) {
            return options
                .map((group: GroupedOption) => group.options.find((option: Option) => option.value === (value.label ? value.value : value)))
                .find((option: Option) => option !== undefined);
        } else if (isMulti && Array.isArray(value)) {
            return options.filter((option: Option) => {
                return value.includes(option.value);
            })
        } else {
            return Array.isArray(value)
                ? value.map((val: string) => options.find((opt: Option) => opt.value === val))
                : options.find((opt: Option) => opt.value === value);
        }
    }
    return;

}

export const createToast =(message: string, isSuccess: boolean = true)=> {
    const toastMessageStyle: any = {
        position: 'top-right'
    };

    const showToast = isSuccess ? toast.success : toast.error;
    showToast(message, toastMessageStyle);


    // let newToast = document.createElement('div');
    // newToast.classList.add('wdr-toast', type);
    // newToast.innerHTML = `
    //     <div class="wdr-toast-content">
    //         <span class="wdr-toast-msg">${text}</span>
    //     </div>
    // `;
    // //@ts-ignore
    // document.querySelector('.wdr-toast-notification').appendChild(newToast);
    // //@ts-ignore
    //
    // newToast.timeOut = setTimeout(function () {
    //     newToast.style.animation = 'hide 0.3s ease 1 forwards';
    //     newToast.addEventListener('animationend', () => {
    //         newToast.remove();
    //     });
    // }, 3000);
}

export const handleFields = (newState: any, value: any, fields: any) => {
    fields = fields.split(".");
    let data = {...newState};
    let currentState = data;

    fields.forEach((field: any, index: number) => {
        if (index === fields.length - 1) {
            currentState[field] = value === null ? "" : value;
        } else {
            if (currentState[field]) {
                currentState = currentState[field];
            } else {
                console.log(`Field "${field}" not found in State.`)
            }
        }
    });

    return data;
};
