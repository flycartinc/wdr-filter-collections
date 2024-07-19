import React from 'react';
import Header from "./Header";
import {Icon, RowWrapper, Text} from "@/src/components/common";
import {CollectionTableHeaderProps} from "@/src/pages/collections/collections.types";
import {useLocalState} from "@/src/zustand/localState";
import {handleSorting} from "@/src/helpers/utils";
import {useLabelsState} from "@/src/zustand";
import {Checkbox} from '@/src/components/ui/checkbox'

const CollectionTableHeaders = ({
                                    selectAllCollection,
                                    selectedCollectionList,
                                    collectionsLength,
                                    sorting,
                                    activeSorting,
                                    setOffset,
                                }: CollectionTableHeaderProps) => {
    const {localState} = useLocalState();
    const {labels} = useLabelsState();
    const collectionLabels = labels.collection_list;

    return <div
        className={`wdr-rules-table-header-container  wdr-rbbt-grid wdr-rbbt-grid-cols-12 wdr-rbbt-items-center wdr-rbbt-w-full wdr-rbbt-py-3 wdr-rbbt-px-3  `}>
        <Header colSpan={`${localState.has_languages ? "wdr-rbbt-col-span-4" : "wdr-rbbt-col-span-3"}`}>
            <RowWrapper gap={"wdr-rbbt-gap-x-3"} alignItems={"wdr-rbbt-items-center"}>
                <Checkbox checked={selectAllCollection.val && collectionsLength === selectedCollectionList.length}
                          onClick={
                              () => {
                                  selectAllCollection.set(!selectAllCollection.val)
                              }
                          }/>
                <RowWrapper extraStyles={"wdr-rbbt-cursor-pointer"} width={""}
                            click={() => handleSorting(setOffset, activeSorting, sorting, "title")}
                            alignItems={"wdr-rbbt-items-center"}>
                    <Text fontWeight={"wdr-rbbt-font-semibold"}
                          color={"wdr-rbbt-text-dark"}>{collectionLabels.title_text}</Text>
                    {
                        ["title_asc", "title_desc"].includes(sorting.val) ?
                            <Icon
                                icon={activeSorting.val ? "sort_down" : "sort_up"}
                                customClass={"sorting-header-icon"}
                                fontSize={"wdr-rbbt-text-xl 2xl:wdr-rbbt-text-xl"}/> :
                            <Icon
                                icon={"arrow_up_down"}
                                customClass={"sorting-header-icon"}
                                fontSize={"wdr-rbbt-text-xl 2xl:wdr-rbbt-text-xl"}/>
                    }
                </RowWrapper>
            </RowWrapper>
        </Header>
        <Header colSpan={`wdr-rbbt-col-span-2`}>
            <Text fontWeight={"wdr-rbbt-font-semibold"}
                  color={"wdr-rbbt-text-dark"}>{collectionLabels.created_label}</Text>
        </Header>
        <Header colSpan={`${localState.has_languages ? "wdr-rbbt-col-span-1" : "wdr-rbbt-col-span-2"}`}>
            <Text fontWeight={"wdr-rbbt-font-semibold"}
                  color={"wdr-rbbt-text-dark"}>{collectionLabels.modified_label}</Text>
        </Header>
        <Header colSpan={`wdr-rbbt-col-span-1`}>
            <Text fontWeight={"wdr-rbbt-font-semibold"}
                  color={"wdr-rbbt-text-dark"}>{collectionLabels.action_label}</Text>
        </Header>
    </div>
};

export default CollectionTableHeaders;