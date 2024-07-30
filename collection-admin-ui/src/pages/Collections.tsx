import React, { useState} from 'react';
import {useLocalState} from "@/src/zustand/localState";
import {useGetCollectionState, useLabelsState, usePathState} from "@/src/zustand";
import {Option, BulkActionFunction} from "@/src/components/common/common.types";
import {PostRequest} from "@/src/helpers/Request";
import {getJSONData} from "@/src/helpers/utils";
import PageWrapper from "@/src/components/common/PageWrapper";
import GroupShimmering from "@/src/components/common/GroupShimmering";
import CollectionTable from "@/src/components/collections/CollectionTable";

const Collections = () => {
    const [loading, setLoading] = React.useState<boolean>(false);
    const {localState} = useLocalState();
    const [limit, setLimit] = React.useState<Option>({label: "10", value: "10"})
    let [offset, setOffset] = React.useState<number>(0);
    const {collections, setCollections} = useGetCollectionState();
    const [totalCollections, setTotalCollections] = React.useState<string>("")
    let [pageCount, setPageCount] = React.useState(0);
    const [search, setSearch] = React.useState<string>("");
    const [sortingOrder, setSortingOrder] = React.useState<string>("id_desc");
    const [activeSorting, setActiveSorting] = React.useState<boolean>(false)
    const [searched, setSearched] = useState<boolean>(false)
    const [selectedCollectionList, setSelectedCollectionList] = React.useState<Array<string>>([]);
    const [selectAllCollection, setSelectAllCollection] = React.useState<boolean>(false);

    const handleSelectCollection = (id: string) => {
        let list = [...selectedCollectionList];
        if (list.includes(id)) {
            list.splice(list.indexOf(id), 1);
            setSelectedCollectionList(list);
        } else {
            setSelectedCollectionList([...list, id])
        }
    }
    const getCollections = async (isSearch: boolean = false) => {
        let params: {
            wfc_nonce: string;
            action: string;
            offset: number;
            limit: string;
            sorting_field: string;
            search?: string;
            status?: string;
        } = {
            wfc_nonce: localState.nonce.collection_list_nonce,
            action: "wfc_get_collections",
            offset: isSearch ? 0 : offset,
            limit: limit.value,
            sorting_field: sortingOrder,
            search: isSearch ? search : ""
        }
        setLoading(true);
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);
        if (resJSON.success) {
            setCollections(resJSON.data.items)
            setTotalCollections(resJSON.data.total_count)
            setPageCount(Math.ceil(resJSON.data.total_count / resJSON.data.limit))
            setSearched(true)
        } else if (resJSON.success === false) {
            // TODO: Toast message
        }
        !isSearch && setSearch("")
        setLoading(false);
    };

    // const handleBulkAction: BulkActionFunction = async (status: string, ids: string[]) => {
    //     let params = {
    //         wdr_nonce: rule_list_nonce,
    //         action: "wdr_bulk_actions_discount_rule",
    //         status,// active,draft,trash
    //         ids,
    //     }
    //     setLoading(true);
    //     let res = await PostRequest(params);
    //     let resJSON = getJSONData(res?.data);
    //     if (resJSON.success) {
    //
    //         alertifyToast(resJSON.data.message)
    //
    //         const lastPage = Math.ceil(parseInt(totalRules.val) / parseInt(limit.value));
    //         const lastPageCount = parseInt(totalRules.val) - offset;
    //         const reduce = parseInt(limit.value);
    //
    //         if (lastPage == pageCount.val && lastPageCount > ids.length) {
    //             getRules();
    //         } else if (status == "trash") {
    //             const newOffset = offset - reduce;
    //             setOffset(newOffset >= 0 ? newOffset : 0);
    //             getRules();
    //         }
    //         getRules();
    //
    //     } else if (resJSON.success === false) {
    //         alertifyToast(resJSON.data.message, false)
    //     }
    //     setSelectAllRule(false);
    //     setSelectedRuleList([])
    //     setBulkActionType({ label: labels.rules_list.bulk_action, value: "bulk_action" })
    // }

    console.log(collections)
    return <PageWrapper customClassName={`wdr-collection-list-container`}>
        {loading ? <GroupShimmering listData={limit.value} dataHeight={`wdr-rbbt-h-[86px]`}/> :
            <CollectionTable
                activeSorting={{
                    val: activeSorting,
                    set: setActiveSorting
                }}
                collections={collections}
                // deleteCollection={handleBulkAction}
                getCollections={getCollections}
                handleSelectCollection={handleSelectCollection}
                // handleStatus={handleBulkAction}
                limit={limit}
                setOffset={setOffset}
                selectAllCollections={{
                    val: selectAllCollection,
                    set: setSelectAllCollection,
                }}
                selectedCollectionList={selectedCollectionList}
                setSelectedCollectionList={setSelectedCollectionList}
                sorting={{
                    val: sortingOrder,
                    set: setSortingOrder
                }}/>}
    </PageWrapper>
};

export default Collections;