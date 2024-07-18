import {create} from "zustand";
import {LabelsState} from "./zustand.types";

export const useLabelsState = create<LabelsState>((set) => ({
    labels: {},
    setLabels: (data) => set({labels: data})
}));

export interface PathState {
    path: string;
    setPath: any;
}

export const usePathState = create<PathState>((set) => ({
    path: "",
    setPath: (data: any) => set({path: data})
}));
type GetCollectionsState = {
    collections: [],
    setCollections: (state: any) => void;
}
export const useGetCollectionState = create<GetCollectionsState>((set) => ({
    collections: [],
    setCollections: (state: any) => set({
        collections: state
    })
}))