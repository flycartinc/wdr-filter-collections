import {Option} from "@/src/components/common/common.types";

export interface ChooseCollectionProps {
    type: string;
    title: string;
    desc: string;
    is_pro: boolean;
}
export interface Filter {
    type: string;
    method?: string;
    value?: string[] | Option[];
}
export interface FilterInputProps {
    errors: string[]
    filterFields: Filter;
    drawer: {
        val: boolean,
        set: React.Dispatch<React.SetStateAction<boolean>>
    }
    keyValue: number;
    iterationKeyValue: number;
    handleOpenEditDrawer: (key_value: number) => void;
    deleteFilter: (key_value: number) => void;
}

export interface Condition {
    type: string;
    options: any;
}


export interface FilterTypeProps {
    drawerSaveLoading: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    }
    isCheckedAllFields: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    },
    isCheckNotCompleted: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    },
    state: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    },
    keyValue: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    },
    error: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    },
    checkAllFields: () => void;
    handleFilterFields: (
        keyValue?: number,
        conditionFields?: any
    ) => void;
    deleteFilter: (key_value: number) => void;
    filterFields: Condition;
    drawer: {
        val: boolean;
        set: React.Dispatch<React.SetStateAction<boolean>>;
    }
}
