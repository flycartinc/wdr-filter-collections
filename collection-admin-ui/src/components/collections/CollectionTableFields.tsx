import React from 'react';
import CollectionTableField from "./CollectionTableField";
import {ColWrapper, Icon, RowWrapper, Text} from "@/src/components/common/Index";
import {CollectionTableFieldProps} from "@/src/pages/collections.types";
import {useNavigate} from "react-router-dom";
import {useLabelsState} from "@/src/zustand";
import {useLocalState} from "@/src/zustand/localState";
import {Card} from "@/src/components/ui/card";
import {Checkbox} from '@/src/components/ui/checkbox'
import {Alert} from '@/src/components/common/Alert';
import {Badge} from '@/src/components/ui/badge';

const CollectionTableFields = ({
                                   collection,
                                   indexField,
                                   deleteCollection,
                                   handleSelectCollection,
                                   selectedCollectionList,
                               }: CollectionTableFieldProps) => {
    const navigate = useNavigate();
    const {labels} = useLabelsState();
    const [duplicateConfirmAlertShow, setDuplicateConfirmAlertShow] = React.useState<boolean>(false)
    const [deleteConfirmAlertShow, setDeleteConfirmAlertShow] = React.useState<boolean>(false)
    const commonLabels = labels.common;
    const {localState} = useLocalState()
    const collectionLabels = labels.collection_list;

    return <Card
        className={`wdr-collection-${collection.id}-container wdr-rbbt-grid wdr-rbbt-grid-cols-12 wdr-rbbt-items-center wdr-rbbt-gap-2 lg:wdr-rbbt-gap-x-3 wdr-rbbt-w-full wdr-rbbt-p-4 wdr-rbbt-bg-white wdr-rbbt-border wdr-rbbt-border-gray-light wdr-rbbt-rounded wdr-rbbt-shadow-box `}>
        <CollectionTableField colSpan={`col-span-3`}>
            <RowWrapper gap={"wdr-rbbt-gap-x-3"} alignItems={"wdr-rbbt-items-center"}>
                <Checkbox checked={selectedCollectionList.includes(collection.id)} onClick={() => {
                    handleSelectCollection(collection.id)
                }}/>
                <ColWrapper gapY={"wdr-rbbt-gap-y-1"}>
                    <Text
                        extraStyles={"wdr-rbbt-overflow-hidden wdr-rbbt-max-w-max wdr-rbbt-overflow-ellipsis wdr-rbbt-whitespace-nowrap wdr-rbbt-py-1 wdr-rbbt-w-[90%]"}
                        color={"wdr-rbbt-text-primary"}
                        cursor={"wdr-rbbt-cursor-pointer"}
                        tooltipTitle={collection.title}
                        click={(e) => {
                            if (e.ctrlKey) {
                                let contentURL = `${localState.admin_url}?page=woo-discount-rules#/collections/${collection.collection_type}/${collection.id}`;
                                window.open(contentURL, '_blank');
                            } else navigate(`/collections/${collection.collection_type}/${collection.id}`)
                        }}>{collection.title}
                    </Text>
                </ColWrapper>
            </RowWrapper>
        </CollectionTableField>
        <CollectionTableField colSpan={`col-span-3`}>
            <RowWrapper gap={"wdr-rbbt-gap-x-3"} alignItems={"wdr-rbbt-items-center"}>
                <Text
                    extraStyles={"wdr-rbbt-overflow-hidden wdr-rbbt-max-w-max wdr-rbbt-overflow-ellipsis wdr-rbbt-whitespace-nowrap wdr-rbbt-py-1 wdr-rbbt-w-[90%]"}
                    color={"wdr-rbbt-text-primary"}
                    cursor={"wdr-rbbt-cursor-pointer"}
                   >Created
                </Text>
            </RowWrapper>
        </CollectionTableField>
        <CollectionTableField colSpan={`col-span-3`}>
            <RowWrapper gap={"wdr-rbbt-gap-x-3"} alignItems={"wdr-rbbt-items-center"}>
                <Text
                    extraStyles={"wdr-rbbt-overflow-hidden wdr-rbbt-max-w-max wdr-rbbt-overflow-ellipsis wdr-rbbt-whitespace-nowrap wdr-rbbt-py-1 wdr-rbbt-w-[90%]"}
                    color={"wdr-rbbt-text-primary"}
                    cursor={"wdr-rbbt-cursor-pointer"}
                   >Modified
                </Text>
            </RowWrapper>
        </CollectionTableField>
        <CollectionTableField colSpan={"col-span-3"}>
            <RowWrapper gap={"2xl:wdr-rbbt-gap-x-5 wdr-rbbt-gap-x-3"}>
                <Icon
                    tooltipTitle={commonLabels.edit_text}
                    color={"wdr-rbbt-text-light hover:wdr-rbbt-text-primary"}
                    icon={"edit"}
                    customClass={"wdr-collection-edit-icon"}
                    click={() => {
                        navigate(`/collections/${collection.id}`)
                    }}
                />
                <Icon
                    tooltipTitle={commonLabels.delete_text}
                    color={"wdr-rbbt-text-light hover:wdr-rbbt-text-red-primary"}
                    icon={"trash"}
                    customClass={"wdr-collection-delete-icon"}
                    click={() => {
                        setDeleteConfirmAlertShow(true)
                    }}
                />
            </RowWrapper>
        </CollectionTableField>
        {
            // @ts-ignore
            <Alert
                {...(deleteConfirmAlertShow && {
                    values: {
                        id: collection.id,
                        setShow: setDeleteConfirmAlertShow,
                        show: deleteConfirmAlertShow,
                        action: deleteCollection,
                        message: collectionLabels.delete_collection_message,
                        ok: collectionLabels.delete_ok,
                        cancel: collectionLabels.delete_cancel,
                        title: collectionLabels.delete_collection_title,
                        status: "delete",
                    },
                })}
            />
        }
    </Card>
};

export default CollectionTableFields;