import React, {ChangeEvent, useState} from 'react';
import {useLocalState} from "@/src/zustand/localState";
import {useGetCollectionState, useLabelsState, usePathState} from "@/src/zustand";
import {Option, BulkActionFunction, CollectionStatus} from "@/src/components/common/common.types";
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
import {useNavigate} from "react-router-dom";
import Pagination from "@/src/components/common/Pagination";
import {Alert} from "@/src/components/common/Alert";

const Collections = () => {
    const [loading, setLoading] = React.useState<boolean>(false);
    const {localState} = useLocalState();
    const [limit, setLimit] = React.useState<Option>({label: "10", value: "10"})
    let [offset, setOffset] = React.useState<number>(0);
    const [bulkActionType, setBulkActionType] = React.useState<Option>({label: "Bulk Action", value: "bulk_action"})
    const [collections, setCollections] = useState([{
        "id": "1",
        "status": "active",
        "priority": "1",
        "exclusive": "1",
        "rule_type": "buy_x_get_y",
        "title": "Buy x get y",
        "description": "",
        "filters": "[{\"type\":\"all_products\"}]",
        "conditions": null,
        "discount_context": "item",
        "discount_data": "{\"type\":\"bxgy_all\",\"operator\":\"product_cumulative\",\"mode\":\"cheapest\",\"recursive\":\"0\",\"ranges\":[{\"from\":\"20\",\"to\":\"30\",\"products\":[],\"categories\":[],\"free_qty\":\"20\",\"free_type\":\"free_product\"}]}",
        "extra_data": "{\"discount_bar\":{\"display\":\"0\",\"badge_color_picker\":\"#ffffff\",\"badge_text_color_picker\":\"#000000\",\"badge_text\":\"\"},\"condition_relationship\":\"and\"}",
        "schedule_from": null,
        "schedule_to": null,
        "usage_limit": null,
        "usage_limit_per_user": null,
        "used_count": "0",
        "languages": null,
        "custom_coupons": null,
        "created_by": "1",
        "created_at": "1720374198",
        "updated_by": "1",
        "updated_at": "1722233855",
        "display_language": "N\/A",
        "created_at_formatted": "July 7, 2024 5:43 pm",
        "updated_at_formatted": "July 29, 2024 6:17 am",
        "schedule_from_formatted": "N\/A",
        "schedule_to_formatted": "N\/A",
        "discount_type_formatted": "Buy X get Y",
        "server_status": "- ( running )"
    }]);
    const [totalCollections, setTotalCollections] = React.useState<string>("")
    let [pageCount, setPageCount] = React.useState(0);
    const [search, setSearch] = React.useState<string>("");
    const [sortingOrder, setSortingOrder] = React.useState<string>("id_desc");
    const [activeSorting, setActiveSorting] = React.useState<boolean>(false)
    const [searched, setSearched] = useState<boolean>(false)
    const [selectedCollectionList, setSelectedCollectionList] = React.useState<Array<string>>([]);
    const [selectAllCollection, setSelectAllCollection] = React.useState<boolean>(false);
    const {labels} = useLabelsState()
    const [currentActiveTabStatus, setCurrentActiveTabStatus] = useState("all")
    const [bulkActionAlertShow, setBulkActionAlertShow] = React.useState<boolean>(false)
   const commonLabels=labels.common;
    const navigate=useNavigate();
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

    const handleChooseBulkActionType = (option: Option) => {
        setBulkActionType(option);
    }

    const handleBulkAction: BulkActionFunction = async (status: string, ids: string[]) => {
        let params = {
            wdr_nonce: localState.nonce.collection_list_nonce,
            action: "wdr_bulk_actions_discount_rule",
            status,// active,draft,trash
            ids,
        }
        setLoading(true);
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);
        if (resJSON.success) {

            alert(resJSON.data.message)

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
            alert(resJSON.data.message)
        }
        setSelectAllCollection(false);
        setSelectedCollectionList([])
        setBulkActionType({label: labels.rules_list.bulk_action, value: "bulk_action"})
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
    const duplicateCollection = async (id: string) => {
        let params = {
            wdr_nonce: localState.nonce.collection_list_nonce,
            action: "wdr_duplicate_discount_rule",
            id
        }
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);
        if (resJSON.success) {
            alert(resJSON.data.message)
            getCollections();
        } else if (resJSON.success === false) {
            alert(resJSON.data.message)
        }


        console.log(collections)
    };

    return <PageWrapper customClassName={`wdr-collection-list-container`}>
        <FlexBetweenWrapper>
            <Tabs>
                <TabsList defaultValue='all'>
                    {
                        collectionStatus.map((status: CollectionStatus, index: number) => {
                            return <TabsTrigger
                                className='!wdr-rbbt-rounded-md !wdr-rbbt-text-sm !wdr-rbbt-font-bold !wdr-rbbt-text-primary data-[state=active]:!wdr-rbbt-bg-primary data-[state=active]:!wdr-rbbt-text-secondary'
                                value={status.value}
                                key={index}
                                onClick={() => {
                                    setCurrentActiveTabStatus(status.value)
                                    setOffset(0)
                                }}
                                data-state={status.value == currentActiveTabStatus ? 'active' : 'inactive'}
                            >{status.label}</TabsTrigger>
                        })
                    }
                </TabsList>
            </Tabs>
        </FlexBetweenWrapper>
        <FlexBetweenWrapper>
            <RowWrapper width={""}>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline"
                                className='wdr-rbbt-flex wdr-rbbt-gap-3 wdr-rbbt-border wdr-rbbt-border-primary'>{bulkActionType.label}
                            <Icon color={"wdr-rbbt-text-primary"} icon={"arrow-down"}
                                  customClass={"wfc-bulk-action-icon"}
                            /> </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {
                            labels.select_options.bulk_action_options.map((item: Option, index: any) => {
                                return <DropdownMenuCheckboxItem
                                    key={index}
                                    checked={item.value == bulkActionType.value}
                                    onClick={() => handleChooseBulkActionType(item)}
                                >
                                    {item.label}
                                </DropdownMenuCheckboxItem>
                            })
                        }
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button
                    className='wdr-rbbt-border wdr-rbbt-border-primary'
                    disabled={!["active", "draft", "trash"].includes(bulkActionType.value) || selectedCollectionList.length <= 0}
                    onClick={() => {
                        setBulkActionAlertShow(true)
                    }}
                >
                    {commonLabels.apply_text}
                </Button>
                <RowWrapper alignItems={"wdr-rbbt-items-center"} extraStyles={"!wdr-rbbt-gap-x-2 wdr-rbbt-relative"}>
                    <Icon
                        extraStyles={"wdr-rbbt-relative wdr-rbbt-left-9 wdr-rbbt-transform"}
                        fontSize={"wdr-rbbt-text-base"}
                        icon={"search"}
                        customClass={"wfc-rule-search-icon"} />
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
                        placeholder={labels.collection_list.search_rules}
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
                            customClass={"wfc-rule-clear-icon"} />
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
            </RowWrapper>
            <Button className='wdr-rbbt-flex wdr-rbbt-gap-2'
                    onClick={() => {
                        navigate(`/collection/0`)
                    }}
            >
                <Icon icon={"add-circle"} customClass={"wfc-add-circle"} color={"wdr-rbbt-text-white"} />
                {commonLabels.add_collections}
            </Button>
        </FlexBetweenWrapper>
        {loading ? <GroupShimmering listData={limit.value} dataHeight={`wdr-rbbt-h-[86px]`}/> :
            <CollectionTable
                activeSorting={{
                    val: activeSorting,
                    set: setActiveSorting
                }}
                duplicateCollection={duplicateCollection}
                collections={collections}
                deleteCollection={handleBulkAction}
                setBulkActionType={setBulkActionType}
                getCollections={getCollections}
                handleSelectCollection={handleSelectCollection}
                handleStatus={handleBulkAction}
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
                    loading={loading} />
            </RowWrapper>}
        {
            // @ts-ignore
            <Alert values={{
                show: bulkActionAlertShow,
                setShow: setBulkActionAlertShow,
                ids: selectedCollectionList,
                action: handleBulkAction,
                message: getBulkActionLabel(bulkActionType.value, labels.collection_list).desc,
                ok: getBulkActionLabel(bulkActionType.value, labels.collection_list).ok,
                cancel: getBulkActionLabel(bulkActionType.value, labels.collection_list).cancel,
                title: getBulkActionLabel(bulkActionType.value, labels.collection_list).title,
                status: bulkActionType.value,
            }}
            />
        }
    </PageWrapper>
}
export default Collections;