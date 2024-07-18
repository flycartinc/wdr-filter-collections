import React, {ChangeEvent, useState} from 'react';
import {CollectionProps} from "@/src/pages/collections/collections.types";
import {useLocalState} from "../../zustand/localState";
import {useLabelsState, usePathState} from "../../zustand";
import {Option} from "@/src/components/common/common.types";
import {PostRequest} from "@/src/helpers/Request";
import {getJSONData} from "@/src/helpers/utils";
import PageWrapper from "@/src/components/common/PageWrapper";
import GroupShimmering from "@/src/components/common/GroupShimmering";

const Collections = ({collections, totalCollections, pageCount}: CollectionProps) => {
    const [loading, setLoading] = React.useState<boolean>(false);
    const {localState} = useLocalState();
    const {labels} = useLabelsState();
    const {path, setPath} = usePathState()
    const [limit, setLimit] = React.useState<Option>({label: "10", value: "10"})
    let [offset, setOffset] = React.useState<number>(0);
    const [search, setSearch] = React.useState<string>("");
    const [sortingOrder, setSortingOrder] = React.useState<string>("id_desc");
    const [searched, setSearched] = useState<boolean>(false)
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
            collections.set(resJSON.data.rules)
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

    return <PageWrapper customClassName={`wdr-collection-list-container`}>
        {loading ? <GroupShimmering listData={limit.value} dataHeight={`wdr-rbbt-h-[86px]`}/> : 'Content'}
    </PageWrapper>
};

export default Collections;