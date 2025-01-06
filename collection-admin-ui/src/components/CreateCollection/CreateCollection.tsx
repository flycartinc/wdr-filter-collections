import React from 'react';
import PageWrapper from "../../components/common/PageWrapper";
import {
    ColWrapper, Icon,
    LoadingAnimation,
    PageTitleContainer,
    RowWrapper, Text,
} from "../../components/common/Index";
import { Button } from '@/src/components/ui/button'
import { useLocalState } from "../../zustand/localState";
import {
    defaultCollectionState,
    useErrorState,
    useFilterFields,
    useLabelsState,
    usePathState,
    useCollectionState
} from "../../zustand";
import { PostRequest } from "../../helpers/Request";
// import {
//     alertifyToast, getDefaultDiscountData,
//     getErrorList,
//     getJSONData, getTypePropertiesToRemove,
//     processField, removeProperties, resetToEmpty
// } from "../../helpers/utils";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Filters from "@/src/components/CreateCollection/Filters/Filters";
import { createToast, getErrorList, getJSONData, processField } from "@/src/helpers/utils";
import TitleSection from "@/src/components/CreateCollection/TitleSection";
import {Card} from "@/src/components/ui/card";



const createCollection = ({ }) => {
    const { localState } = useLocalState();
    const { labels } = useLabelsState();
    const collectionLabels = labels.collection;
    // const commonLabels = labels.common;
    const actionType: any = useParams().type;
    const State = useCollectionState().collectionState;
    const setState = useCollectionState().setCollectionState;
    const { collection_id, type } = useParams<string>();
    const navigate = useNavigate();
    const { collection_save_nonce, collection_edit_nonce } = localState.nonce;
    const [isSaving, setIsSaving] = React.useState(false);
    const [showFilterWarning, setShowFilterWarning] = React.useState(false);
    const [serverTime, setServerTime] = React.useState<string>("")
    const { setAllFilterFields } = useFilterFields();
    const { path, setPath } = usePathState()
    const [loading, setLoading] = React.useState(false);
    const { setErrors, setErrorList } = useErrorState();
    const location = useLocation()
    const redirection = (id: string) => {
        let data = { ...State };
        data.id = id;
        setState(data);
        navigate(`/collections/${id}`);
    }
    const getCollectionData = async (id: any) => {
        let params = {
            wfc_nonce: collection_edit_nonce,
            action: "wfc_get_collection",
            id,
        }
        setLoading(true);
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);

        if (resJSON.success && resJSON.data !== null && id !== "0") {
            processField(resJSON.data, 'filters');
            processField(resJSON.data, 'relation_type');
            setAllFilterFields(resJSON?.data.filter_fields);
            setState(resJSON.data);
        } else if (resJSON.success === true && id === "0") {
            setAllFilterFields(resJSON?.data.filter_fields);
            setServerTime(resJSON?.data.server_time);
            collection_id !== "0" && alert(resJSON.data.message)
        }
        console.log(State)

        setLoading(false);
    }

    const saveCollection = async (close: boolean) => {
        setIsSaving(true);
        setShowFilterWarning(true);
        // @ts-ignore
        const isCreated: boolean = ["0", 0].includes(collection_id);

        let params: any = {
            wfc_nonce: collection_save_nonce,
            action: "wfc_collection_save",
        }
        if ("filter_fields" in State)
            delete State.filter_fields;

        Object.keys(State).map((key: string) => {
            if (["filters", "relation_type"].includes(key)) {
                // @ts-ignore
                params[key] = JSON.stringify(State[key]);
            } else {
                // @ts-ignore
                params[key] = State[key];
            }
        })
        setLoading(true);
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);
        if (resJSON.success) {
            createToast(resJSON.data.message, 'wdr-success')
            if (close) {
                navigate("/collections")
            } else {
                isCreated && redirection(resJSON.data.id)
            }
            setShowFilterWarning(false);
            setErrors({});
            setErrorList([]);
            await getCollectionData(resJSON.data.id === undefined ? collection_id : resJSON.data.id);

        } else if (resJSON.success === false) {
            createToast(resJSON.data.message, 'wdr-error')
            setErrors(resJSON.data);
            getErrorList(resJSON.data, setErrorList);
        }
        setIsSaving(false)
        setLoading(false);
    }

    const saveAndClose = () => {
        saveCollection(true);
    }

    React.useEffect(() => {
        setPath(location.pathname.split('/').pop())
        setState({
            id: "0",
            title: "",
            description: "",
            filters: [],
            relation_type: "and"
        });
    }, [])

    React.useEffect(() => {
        getCollectionData(collection_id);

        return () => {
            setState({
                id: "0",
                title: "",
                description: "",
                filters: [],
                relation_type: "and"
            });
            setErrors({});
            setErrorList([]);
        }
    }, [collection_id])

    return <PageWrapper bgColor={"wdr-rbbt-bg-white"} customClassName={"wdr-create-collection-page-container"}>

        {loading ?
            <LoadingAnimation height={"wdr-rbbt-h-75vh"} /> :
            <ColWrapper extraStyles={"wdr-rbbt-gap-y-3 md:wdr-rbbt-gap-y-4"}>

                <RowWrapper>

                    <ColWrapper width={"wdr-rbbt-w-8/12"} gapY={"wdr-rbbt-gap-y-2 md:wdr-rbbt-gap-y-3"}>
                        <RowWrapper extraStyles={"wdr-rbbt-mt-2 wdr-rbbt-flex wdr-rbbt-gap-4"}
                            alignItems={"wdr-rbbt-items-center"}>
                            <Icon click={() => navigate("/collections")}
                                fontSize="wdr-rbbt-text-lg md:wdr-rbbt-text-3xl"
                                color={"wdr-rbbt-text-light"} icon={"arrow-line-left"}
                                fontWeight={"wdr-rbbt-font-semibold"}
                                customClass={"collection-back-icon"} />

                            <PageTitleContainer label={localState.plugin_title} version={`v${localState.version}`} />
                        </RowWrapper>
                        {/*title section*/}
                        <TitleSection collection_id={collection_id} loading={loading} />
                        {/* ************************ Filter section ********************************** */}
                        <ColWrapper width={"wdr-rbbt-w-full"} gapY={"wdr-rbbt-gap-y-2 md:wdr-rbbt-gap-y-3"}>
                            { State.show_rule_notice && (
                                <Card className="wdr-rbbt-p-2">
                                    <RowWrapper alignItems={"wdr-rbbt-items-center"}>
                                        <Icon
                                            icon={"danger"}
                                            color={"wdr-rbbt-text-orange-dark"}
                                            customClass={"wdr-danger-icon"}
                                        />
                                        <Text
                                            fontSize={"wdr-rbbt-text-[12px]"}
                                            color={"wdr-rbbt-text-destructive"}
                                        >
                                            {labels.common.show_rule_used_alert}
                                        </Text>
                                    </RowWrapper>
                                </Card>
                            )}
                        </ColWrapper>
                        <Filters loading={loading}
                            showFilterWarning={{ val: showFilterWarning, set: setShowFilterWarning }} />
                    </ColWrapper>

                    <ColWrapper width={"wdr-rbbt-w-4/12"} height={"wdr-rbbt-h-50vh"}
                        extraStyles={" wdr-rbbt-rounded-md wdr-rbbt-px-2"}>
                        <RowWrapper alignItems={"wdr-rbbt-items-center"} justifyContent={"wdr-rbbt-justify-end"}
                            width={""}>
                            <RowWrapper alignItems={"wdr-rbbt-items-center"} width={""}>
                                <Button
                                    disabled={isSaving || State.filters.length == 0}
                                    onClick={() => saveCollection(false)}
                                >{collectionLabels.save_collection}</Button>
                                <Button
                                    className='!wdr-rbbt-border-primary hover:wdr-rbbt-bg-white wdr-rbbt-border wdr-rbbt-bg-white !wdr-rbbt-text-black'
                                    disabled={isSaving || State.filters.length == 0}
                                    onClick={saveAndClose}>{collectionLabels.save_and_close}</Button>
                                <Button variant="destructive" onClick={() => {
                                    setState(defaultCollectionState);
                                    navigate("/collections");
                                }}
                                >{collectionLabels.cancel_text}</Button>
                            </RowWrapper>
                        </RowWrapper>
                    </ColWrapper>
                </RowWrapper>
            </ColWrapper>
        }
    </PageWrapper>
}
    ;

export default createCollection;


