import React, {ChangeEvent, useState} from 'react';
import {CollectionProps} from "@/src/pages/collections/collections.types";
import {useLocalState} from "../../zustand/localState";
import {useLabelsState, usePathState} from "../../zustand";
import {Option, MultiDeleteFunction} from "@/src/components/common/common.types";
import {PostRequest} from "@/src/helpers/Request";
import {getJSONData} from "@/src/helpers/utils";
import PageWrapper from "@/src/components/common/PageWrapper";
import GroupShimmering from "@/src/components/common/GroupShimmering";
import CollectionTable from "@/src/pages/collections/components/CollectionTable";

const Collections = ({collections, totalCollections, pageCount}: CollectionProps) => {
    const [loading, setLoading] = React.useState<boolean>(false);
    const {localState} = useLocalState();
    const {labels} = useLabelsState();
    const {path, setPath} = usePathState()
    const [limit, setLimit] = React.useState<Option>({label: "10", value: "10"})
    let [offset, setOffset] = React.useState<number>(0);
    const [search, setSearch] = React.useState<string>("");
    const [sortingOrder, setSortingOrder] = React.useState<string>("id_desc");
    const [activeSorting, setActiveSorting] = React.useState<boolean>(false)
    const [searched, setSearched] = useState<boolean>(false)
    const [selectedCollectionList, setSelectedCollectionList] = React.useState<Array<string>>([]);
    const [selectAllCollection, setSelectAllCollection] = React.useState<boolean>(false);
    const handleMultiDelete: MultiDeleteFunction = (ids: string[]) => {
        console.log('multiDelete', ids)
    }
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
            collections.set(resJSON.data.items)
            totalCollections.set(resJSON.data.total_count)
            pageCount.set(Math.ceil(resJSON.data.total_count / resJSON.data.limit))
            setSearched(true)
        } else if (resJSON.success === false) {
            // TODO: Toast message
        }
        !isSearch && setSearch("")
        setLoading(false);
    };
    React.useEffect(() => {
        getCollections()
        setPath(location.pathname)
    }, [limit, offset, sortingOrder])
    console.log(collections)
    return <PageWrapper customClassName={`wdr-collection-list-container`}>
        {loading ? <GroupShimmering listData={limit.value} dataHeight={`wdr-rbbt-h-[86px]`}/> :
            <CollectionTable
                activeSorting={{
                    val: activeSorting,
                    set: setActiveSorting
                }}
                collections={collections.val}
                deleteCollection={handleMultiDelete}
                getCollections={getCollections}
                handleSelectCollection={handleSelectCollection}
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