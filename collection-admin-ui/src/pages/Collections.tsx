import React, {ChangeEvent, useEffect, useState} from 'react';
import {useLocalState} from "@/src/zustand/localState";
import {useGetCollectionState, useLabelsState, usePathState} from "@/src/zustand";
import {Option, BulkDeleteFunction, CollectionStatus} from "@/src/components/common/common.types";
import {PostRequest} from "@/src/helpers/Request";
import {getBulkActionLabel, getJSONData} from "@/src/helpers/utils";
import PageWrapper from "@/src/components/common/PageWrapper";
import GroupShimmering from "@/src/components/common/GroupShimmering";
import CollectionTable from "@/src/components/collections/CollectionTable";
import {Tabs, TabsList, TabsTrigger} from "@/src/components/ui/tabs";
import FlexBetweenWrapper from "@/src/components/common/FlexBetweenWrapper";
import RowWrapper from "@/src/components/common/RowWrapper";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger
} from "@/src/components/ui/dropdown-menu";
import {Button} from "@/src/components/ui/button";
import Icon from "@/src/components/common/Icon";
import {Input} from "@/src/components/ui/input";
import {useLocation, useNavigate} from "react-router-dom";
import Pagination from "@/src/components/common/Pagination";
import {Alert} from "@/src/components/common/Alert";

const Collections = () => {
    const [loading, setLoading] = React.useState<boolean>(false);
    const {localState} = useLocalState();
    const [limit, setLimit] = React.useState<Option>({label: "10", value: "10"})
    let [offset, setOffset] = React.useState<number>(0);
    const [bulkActionType, setBulkActionType] = React.useState<Option>({label: "Bulk Action", value: "bulk_action"})
    const [collections, setCollections] = useState([]);
    const [totalCollections, setTotalCollections] = React.useState<string>("")
    let [pageCount, setPageCount] = React.useState(0);
    const {setPath} = usePathState()
    const [search, setSearch] = React.useState<string>("");
    const [sortingOrder, setSortingOrder] = React.useState<string>("id_desc");
    const [activeSorting, setActiveSorting] = React.useState<boolean>(false)
    const [searched, setSearched] = useState<boolean>(false)
    const [selectedCollectionList, setSelectedCollectionList] = React.useState<Array<string>>([]);
    const [selectAllCollection, setSelectAllCollection] = React.useState<boolean>(false);
    const {labels} = useLabelsState()
    const [bulkDeleteAlertShow, setBulkDeleteAlertShow] = React.useState<boolean>(false)
    const commonLabels = labels.common;
    const navigate = useNavigate();
    const location = useLocation()
    const handleSelectCollection = (id: string) => {
        let list = [...selectedCollectionList];
        if (list.includes(id)) {
            list.splice(list.indexOf(id), 1);
            setSelectedCollectionList(list);
        } else {
            setSelectedCollectionList([...list, id])
        }
    }

    const collectionStatus: CollectionStatus[] = [
        {
            label: "All",
            value: "all",
        },
        {
            label: "Active",
            value: "active",
        },
        {
            label: "Draft",
            value: "draft",
        },
    ]

    const handleSelectAllCollection = () => {
        let list: string[] = [];
        collections.map((rule: any) => {
            return list.push(rule.id);
        })
        setSelectedCollectionList(list);
    }
    useEffect(() => {
        selectAllCollection ? handleSelectAllCollection() : setSelectedCollectionList([])
    }, [selectAllCollection]);

    useEffect(() => {
        if (collections.length != 0) {
            if (collections.length == selectedCollectionList.length) {
                setSelectAllCollection(true)
            }
        }
    }, [selectedCollectionList])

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


    const handleBulkDelete: BulkDeleteFunction = async (status: string, ids: string[]) => {
        let params = {
            wfc_nonce: localState.nonce.collection_list_nonce,
            action: "wfc_bulk_delete_collections",
            ids,
        }
        setLoading(true);
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);
        if (resJSON.success) {
            //alert(resJSON.data.message)

            const lastPage = Math.ceil(parseInt(totalCollections) / parseInt(limit.value));
            const lastPageCount = parseInt(totalCollections) - offset;
            const reduce = parseInt(limit.value);

            if (lastPage == pageCount && lastPageCount > ids.length) {
                getCollections();
            } else if (status == "trash") {
                const newOffset = offset - reduce;
                setOffset(newOffset >= 0 ? newOffset : 0);
                getCollections();
            }
            getCollections();

        } else if (resJSON.success === false) {
            //alert(resJSON.data.message)
        }
        setSelectAllCollection(false);
        setSelectedCollectionList([])
        setBulkActionType({label: labels.collections_list.bulk_action, value: "bulk_action"})
    }

    const handlePagination = (data: any) => {
        let selectedPage = data.selected;
        let Offset = Math.ceil(selectedPage * parseInt(limit.value));
        setOffset(Offset);
    }
    const handleLimitAction = (option: Option) => {
        setOffset(0)
        setSelectedCollectionList([]);
        setSelectAllCollection(false);
        setLimit(option)
    }

    React.useEffect(() => {
        getCollections();
        setPath(location.pathname)
    }, [limit, offset, sortingOrder])

    return <PageWrapper customClassName={`wdr-collection-list-container`}>
        <FlexBetweenWrapper>
            <RowWrapper width={""}>
                {selectedCollectionList.length > 0 ?
                    <Button
                        className='wdr-rbbt-border wdr-rbbt-border-primary'
                        onClick={() => {
                            setBulkDeleteAlertShow(true)
                        }}
                    >
                        {commonLabels.delete_text}
                    </Button> :
                    <RowWrapper alignItems={"wdr-rbbt-items-center"}
                                extraStyles={"!wdr-rbbt-gap-x-2 wdr-rbbt-relative"}>
                        <Icon
                            extraStyles={"wdr-rbbt-absolute wdr-rbbt-left-4 wdr-rbbt-transform"}
                            fontSize={"wdr-rbbt-text-base"}
                            icon={"search"}
                            customClass={"wfc-collection-search-icon"}/>
                        <Input
                            className="wdr-rbbt-pl-10 !wdr-rbbt-w-68"
                            value={search}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                setSearched(false);
                                setSearch(e.target.value)
                            }}
                            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                                if (e.key === "Enter") getCollections(true);
                            }}
                            placeholder={labels.collection_list.search_collections}
                        />
                        {
                            search.length > 0 &&
                            <Icon
                                extraStyles={"wdr-rbbt-absolute wdr-rbbt-right-24"}
                                click={search.length > 0 ? () => {
                                    setSearch("")
                                    searched && getCollections(false)
                                } : () => {
                                }}
                                fontSize={"wdr-rbbt-text-lg"}
                                icon={"close-circle"}
                                customClass={"wfc-collection-clear-icon"}/>
                        }
                        <Button
                            disabled={search.length == 0}
                            onClick={() => getCollections(true)}
                        >
                            {/*{commonLabels.apply_text}*/} Search
                        </Button>
                        {/*<Icon*/}
                        {/*    cursor={search.length > 0 ? "wdr-rbbt-cursor-pointer" : "wdr-rbbt-cursor-not-allowed"}*/}
                        {/*    color={"wdr-rbbt-text-light"}*/}
                        {/*    click={search.length > 0 ? () => getRules(false) : () => {*/}
                        {/*    }}*/}
                        {/*    tooltipTitle={commonLabels.refresh_text}*/}
                        {/*    extraStyles={"wdr-rbbt-relative  wdr-rbbt-right-5 wdr-rbbt-border wdr-rbbt-border-gray-light wdr-rbbt-p-2 wdr-rbbt-rounded"}*/}
                        {/*    icon={"refresh"} customClass={"wdr-rule-refresh-icon"}/>*/}
                    </RowWrapper>
                }
            </RowWrapper>
            <Button className='wdr-rbbt-flex wdr-rbbt-gap-2'
                    onClick={() => {
                        navigate(`/collections/0`)
                    }}
            >
                <Icon icon={"add-circle"} customClass={"wfc-add-circle"} color={"wdr-rbbt-text-white"}/>
                {commonLabels.add_collections}
            </Button>
        </FlexBetweenWrapper>
        {loading ? <GroupShimmering listData={limit.value} dataHeight={`wdr-rbbt-h-[86px]`}/> :
            <CollectionTable
                activeSorting={{
                    val: activeSorting,
                    set: setActiveSorting
                }}
                collections={collections}
                deleteCollection={handleBulkDelete}
                setBulkActionType={setBulkActionType}
                getCollections={getCollections}
                handleSelectCollection={handleSelectCollection}
                handleStatus={handleBulkDelete}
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
        {(collections.length > 0 || parseInt(totalCollections) > 0) &&
            <RowWrapper alignItems={"wdr-rbbt-items-center"} justifyContent={"wdr-rbbt-justify-end"}>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline"
                                className='wdr-rbbt-flex wdr-rbbt-gap-3 wdr-rbbt-border wdr-rbbt-border-primary'>{limit.label}
                            <Icon color={"wdr-rbbt-text-primary"} icon={"arrow-down"}
                                  customClass={"wdr-bulk-action-icon"}
                            /> </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {
                            labels.select_options.limit_options.map((item: Option, index: any) => {
                                return <DropdownMenuCheckboxItem
                                    key={index}
                                    checked={item.value == limit.value}
                                    onClick={() => handleLimitAction(item)}
                                >
                                    {item.label}
                                </DropdownMenuCheckboxItem>
                            })
                        }
                    </DropdownMenuContent>
                </DropdownMenu>
                <Pagination
                    handlePageClick={handlePagination}
                    pageCount={pageCount}
                    forcePage={Math.floor(offset / parseInt(limit.value))}
                    limit={parseInt(limit.value)}
                    loading={loading}/>
            </RowWrapper>}
        {
            // @ts-ignore
            <Alert values={{
                show: bulkDeleteAlertShow,
                setShow: setBulkDeleteAlertShow,
                ids: selectedCollectionList,
                action: handleBulkDelete,
                title: labels.collection_list.bulk_delete_title,
                message: labels.collection_list.bulk_delete_desc,
                ok: labels.collection_list.bulk_delete_ok,
                cancel: labels.collection_list.bulk_delete_cancel,
                status: "trash",
            }}
            />
        }
    </PageWrapper>
}
export default Collections;