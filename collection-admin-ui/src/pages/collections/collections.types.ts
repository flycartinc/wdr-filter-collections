import React from "react";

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