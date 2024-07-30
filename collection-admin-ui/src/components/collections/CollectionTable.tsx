import React, {lazy} from 'react';
import CollectionTableHeaders from "@/src/components/collections/CollectionTableHeaders";

const CollectionTableFields = lazy(() => import(/* CollectionTableFields */'./CollectionTableFields'))
import {CollectionTableProps} from "@/src/pages/collections.types";
import {ColWrapper, ShimmerLoader, Text, Icon} from "@/src/components/common/Index";
import {useLabelsState} from "@/src/zustand";
import {useNavigate} from "react-router-dom";
import {Button} from "@/src/components/ui/button";

const CollectionTable = ({
                             collections,
                             handleDragStart,
                             handleDragOver,
                             handleDrop,
                             dropTargetIndex,
                             enableDragOrdering,
                             setEnableDragOrdering,
                             deleteCollection,
                             duplicateCollection,
                             handleStatus,
                             handleSelectCollection,
                             selectedCollectionList,
                             selectAllCollections,
                             setSelectedCollectionList,
                             setBulkActionType,
                             limit,
                             setOffset,
                             sorting,
                             activeSorting
                         }: any) => {
    const {labels} = useLabelsState();
    const navigate = useNavigate();

    return <div
        className={`wdr-rule-table-container wdr-rbbt-mt-1 wdr-rbbt-flex wdr-rbbt-min-h-[400px] wdr-rbbt-flex-col  `}>
        <CollectionTableHeaders
            setOffset={setOffset}
            limit={limit}
            selectedCollectionList={selectedCollectionList}
            selectAllCollection={selectAllCollections}
            collectionsLength={collections.length}
            ordering={{val: enableDragOrdering, set: setEnableDragOrdering}}
            sorting={sorting}
            activeSorting={activeSorting}
        />
        {collections.length > 0 ? <ColWrapper>
            {collections.map((collection: any, index: number) => {
                return <React.Suspense key={index} fallback={<ShimmerLoader height={"wdr-rbbt-h-10"}/>}>
                    <CollectionTableFields
                        key={index}
                        duplicateCollection={duplicateCollection}
                        setBulkActionType={setBulkActionType}
                        collection={collection}
                        indexField={index}
                        handleDragStart={handleDragStart}
                        handleDragOver={handleDragOver}
                        handleDrop={handleDrop}
                        dropTargetIndex={dropTargetIndex}
                        enableDragOrdering={enableDragOrdering}
                        deleteCollection={deleteCollection}
                        handleStatus={handleStatus}
                        handleSelectCollection={handleSelectCollection}
                        selectedCollectionList={selectedCollectionList}
                        setSelectedCollectionList={setSelectedCollectionList}
                    />
                </React.Suspense>
            })}
        </ColWrapper> : <ColWrapper alignItems={"wdr-rbbt-items-center"} justifyContent={"wdr-rbbt-justify-center"}
                                    extraStyles={"wdr-rbbt-min-h-[400px]"}>
            <Icon fontSize={"wdr-rbbt-text-[80px]"} icon={"not-found"} customClass={"wdr-empty-rule-icon"}/>
            <Text fontSize={"wdr-rbbt-text-base"} color={"wdr-rbbt-text-dark"}>{labels.common.no_rules_found}</Text>
            {/*<Button className=' wdr-rbbt-flex wdr-rbbt-gap-2'
                    onClick={() => {
                        navigate(`/add_new_rule`)
                    }}
            >
                <Icon icon={"add-circle"} customClass={"wdr-add-rule-icon"} color={"wdr-rbbt-text-white"}/>
                {labels.common.add_rules}
            </Button>*/}
        </ColWrapper>}


    </div>
};

export default CollectionTable;