import React from "react";
import { Option, ToggleSwitchValues } from "@/src/components/common/common.types";

export interface CollectionTableProps {
    collections: any;
    handleDragStart: (e: React.DragEvent<HTMLDivElement>, index: number) => void;
    handleDragOver: (e: React.DragEvent, index: number) => void;
    handleDrop: (e: React.DragEvent<HTMLDivElement>, targetId: number) => void;
    dropTargetIndex: number | null;
    enableDragOrdering: boolean;
    setEnableDragOrdering: React.Dispatch<React.SetStateAction<boolean>>;
    deleteCollection: (status: string, ids: string[]) => void;
    duplicateCollection: (id: string) => void;
    handleStatus: (id: string, ids: string[]) => void;
    handleSelectCollection: (id: string) => void;
    selectedCollectionList: string[];
    setSelectedCollectionList: React.Dispatch<React.SetStateAction<string[]>>
    selectAllCollections: {
        val: boolean,
        set: React.Dispatch<React.SetStateAction<boolean>>;
    }
    setBulkActionType: React.Dispatch<React.SetStateAction<Option>>;
    limit: Option;
    setOffset: React.Dispatch<React.SetStateAction<number>>,
    getCollections: (value: boolean) => void;
    sorting: {
        val: string;
        set: React.Dispatch<React.SetStateAction<string>>;
    };
    activeSorting: {
        val: boolean;
        set: React.Dispatch<React.SetStateAction<boolean>>;
    }
}
export interface CollectionProps {
    collections: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    },
    totalCollections: {
        val: any,
        set: React.Dispatch<React.SetStateAction<any>>
    },
    pageCount: {
        val: number,
        set: React.Dispatch<React.SetStateAction<number>>
    }
}

export type CollectionTableFieldProps = {
    collection: DataTypes,
    handleDragStart: (e: React.DragEvent<HTMLDivElement>, index: number) => void,
    handleDragOver: (e: React.DragEvent, index: number) => void,
    handleDrop: (e: React.DragEvent<HTMLDivElement>, targetId: number) => void,
    indexField: number,
    dropTargetIndex: number | null,
    enableDragOrdering: boolean,
    deleteCollection: (status: string, ids: string[]) => void;
    duplicateCollection: (id: string) => void;
    handleStatus: (id: string, ids: string[]) => void;
    handleSelectCollection: (id: string) => void;
    selectedCollectionList: string[];
    setSelectedCollectionList: React.Dispatch<React.SetStateAction<string[]>>
    setBulkActionType: React.Dispatch<React.SetStateAction<Option>>
}

export interface CollectionsTableHeaderProps {
    ordering: {
        val: boolean,
        set: (b: boolean) => void,
    },
    selectAllCollection: {
        val: boolean,
        // set: React.Dispatch<React.SetStateAction<boolean>>;
        set: any;
    },
    limit: Option;
    setOffset: React.Dispatch<React.SetStateAction<number>>,
    selectedCollectionList: string[];
    collectionsLength: number;
    sorting: {
        val: string;
        set: React.Dispatch<React.SetStateAction<string>>;
    };
    activeSorting: {
        val: boolean;
        set: React.Dispatch<React.SetStateAction<boolean>>;
    }
}

export interface DataTypes {
    id: string,
    checked: boolean,
    title: string,
    exclusive: string;
    rule_type: string,
    discount_type_formatted: string,
    start_date: string,
    expires_on: string,
    created_at: string,
    create_at_formatted: string,
    status: ToggleSwitchValues,
    schedule_from_formatted: string,
    schedule_to_formatted: string,
    display_language?: string,
    priority: string,
    server_status?: string;
    server_msg?: string;
}

export interface HeaderProps {
    colSpan: string,
    gap?: string,
}