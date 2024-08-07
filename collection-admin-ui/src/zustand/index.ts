import {create} from "zustand";
import {LabelsState} from "./zustand.types";
import {Option} from "@/src/components/common/common.types";

export const useLabelsState = create<LabelsState>((set) => ({
    labels: {},
    setLabels: (data) => set({labels: data})
}));


export let defaultCollectionState: CreateCollectionState = {
    id: "0",
    title: "",
    description: "",
    filters: [
        {
            type: "all_products",
        },
    ],
    relation_type:"or"
};

export interface PathState {
    path: string;
    setPath: any;
}
export interface Filter {
    type: string;
    method?: string;
    value?: string[] | Option[];
}
export interface CreateCollectionState {
    id: string;
    title: string;
    description: string;
    filters: Filter[],
    relation_type:string;
}

type CreateCollectionStore = {
    collectionState: CreateCollectionState;
    setCollectionState: (state: any) => void;
}

export const usePathState = create<PathState>((set) => ({
    path: "",
    setPath: (data: any) => set({path: data})
}));

type ErrorStateStore = {
    errors: any,
    errorList: any,
    setErrors: (errors: any) => void,
    setErrorList: (errors: any) => void,
}

export const useErrorState = create<ErrorStateStore>((set) => ({
    errors: {},
    errorList: [],
    setErrorList: (list: any) => set({
        errorList: list
    }),
    setErrors: (errors: any) => set({
        errors
    })

}))

type GetCollectionsState = {
    collections: [],
    setCollections: (state: any) => void;
}

type FilterFieldsProps = {
    allFilterFields: any;
    setAllFilterFields: (data: any) => void;
}

export const useFilterFields = create<FilterFieldsProps>((set) => ({
    allFilterFields: {},
    setAllFilterFields: (data: any) => set({ allFilterFields: data })
}))

export const useGetCollectionState = create<GetCollectionsState>((set) => ({
    collections: [],
    setCollections: (state: any) => set({
        collections: state
    })
}))

export const useCollectionState = create<CreateCollectionStore>((set:any) => ({
    collectionState: defaultCollectionState,
    setCollectionState: (state: CreateCollectionState) => set({
        collectionState: state
    })
}))
