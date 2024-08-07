import React from "react";
import {
    ColWrapper,
    RowWrapper, SelectField,
    Text,
} from "@/src/components/common/Index";
import SectionFieldsWrapper from "@/src/components/common/SectionFieldWrapper";
import {Filter} from "@/src/components/CreateCollection/CreateCollection.types";
import {
    useErrorState,
    useFilterFields,
    useLabelsState,
    useCollectionState,
} from "@/src/zustand";
import {
    getJSONData, handleFields,
    handleShowAllProductsWarningCard,
} from "@/src/helpers/utils";
import SectionTitleDescContainer from "@/src/components/common/SectionTitleDescContainer";
import {FilterTypeDropdown} from "./FilterTypeDropdown";
import FilterContainer from "./FilterContainer";
import Icon from "../../common/Icon";
import {Card} from "@/src/components/ui/card";
import FilterInputSheet from "./FilterInputSheet";
import {useLocalState} from "@/src/zustand/localState";
import {PostRequest} from "@/src/helpers/Request";
import {Option} from "@/src/components/common/common.types";

export interface FiltersProps {
    showFilterWarning: {
        val: boolean;
        set: React.Dispatch<React.SetStateAction<boolean>>;
    };
    loading: boolean;
}

const Filters = ({showFilterWarning, loading}: FiltersProps) => {
    const State = useCollectionState().collectionState;
    const setState = useCollectionState().setCollectionState;
    const [drawerSaveLoading, setDrawerSaveLoading] = React.useState<boolean>(false)
    const [show, setShow] = React.useState(false);
    const {labels} = useLabelsState();
    const {allFilterFields} = useFilterFields();
    const localState = useLocalState().localState
    const [isDrawerForUpdate, setIsDrawerForUpdate] = React.useState<boolean>(false);
    const [showDrawer, setShowDrawer] = React.useState<boolean>(false);
    const [tempErrorsList, setTempErrorsList] = React.useState<any>({})
    const [isCheckedAllFields, setIsCheckedAllFields] = React.useState<boolean>(false);
    const [tempFilter, setTempFilter] = React.useState<any>({})
    const [keyValue, setKeyValue] = React.useState<any>(null)
    const {errorList, setErrorList} = useErrorState();
    // let inputFieldsJSON = getFilterFields(allFilterFields, filter.type);

    const getDefaultState: any = (filterType: string) => {
        if (allFilterFields.hasOwnProperty(filterType)) {
            const filter = allFilterFields[filterType].fields;
            const method = filter.method ? filter.method.default : null;
            const value = filter.value ? filter.value.default : [];

            return {
                type: filterType,
                method: method,
                value: value,
            };
        }
    };

    const handleFIlterFields = (fields: any) => {
        let data = {...State};
        if (fields !== undefined && (keyValue >= 0) && isDrawerForUpdate) {
            data.filters[keyValue] = fields;
            setState(data);
        } else {
            data.filters.push(fields)
            setState({...State, filters: data.filters});
        }
    };


    const handleAddFilter = (type: string) => {
        let data = {...State};
        if (type == "all_products") {
            data.filters.unshift(getDefaultState(type));
            setState(data);
        } else {
            setIsDrawerForUpdate(false)
            setTempFilter(getDefaultState(type));
            setShow(false);
        }
    };

    const matchAllOrAny = [
        {
            value: "and",
            label: labels.common.match_all
        },
        {
            value: "or",
            label: labels.common.match_any
        }
    ]

    const handleUpdateFilter = (
        key_value: number,
        type: string,
        fields: Filter
    ) => {
        let data = {...State};
        data.filters[key_value] = fields;
        setState(data);
    };

    const handleOpenEditDrawer = (key_value: number) => {
        const tempFilter = State.filters[key_value];
        setTempFilter(tempFilter);
        setKeyValue(key_value);
        setIsDrawerForUpdate(true);
        setShowDrawer(true);
    }

    const deleteFilter = (key_value: number) => {
        let data = {...State};
        let dataFilters = data.filters;
        dataFilters.splice(key_value, 1);
        data.filters = dataFilters;
        setErrorList([]);
        setState(data);
    };

    const checkAllFields = async () => {
        setDrawerSaveLoading(true)
        let params = {
            wdr_nonce: localState.nonce.collection_validate_nonce,
            action: "wfc_collection_filter_validate",
            filters: tempFilter ? JSON.stringify(tempFilter) : {},
        }
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);
        if (resJSON.success) {
            handleFIlterFields(tempFilter);
            setIsCheckedAllFields(true)
            setDrawerSaveLoading(false)
            setTimeout(() => {
                setShowDrawer(false)
                setTempFilter({})
                setTempErrorsList({})
                setKeyValue(null)
            }, 300)

        } else if (resJSON.success === false) {
            setIsCheckedAllFields(false)
            setDrawerSaveLoading(false)
            if (resJSON.data?.field_error) {
                setTempErrorsList(resJSON.data.field_error)
            }
        }
    }

    return (
        <Card className="wdr-rbbt-p-4 !wdr-rbbt-shadow-md">
            <ColWrapper>
                <RowWrapper justifyContent={"wdr-rbbt-justify-between wdr-rbbt-grid wdr-rbbt-grid-cols-12"}>
                    <SectionTitleDescContainer
                        extraStyles={"wdr-rbbt-col-span-9"}
                        title={labels.filters.title}
                        desc={labels.filters.desc}
                    />
                    <ColWrapper customClassName={"wdr-rbbt-flex-col wdr-rbbt-items-end !wdr-rbbt-gap-y-2 wdr-rbbt-col-span-3"}>
                        <Text color={"wdr-rbbt-text-light"} fontSize={"wdr-rbbt-text-xs"}
                              fontWeight={"wdr-rbbt-font-semibold"}>
                            {labels.filters.filter_relationship}
                        </Text>
                        <SelectField
                            value={State.relation_type}
                            options={matchAllOrAny}
                            onChange={(value: Option) => {
                                console.log(value)
                                setState(handleFields(State, value, "relation_type"))
                            }}
                            customClassName={'!wdr-rbbt-w-auto'} />

                    </ColWrapper>
                    {/*<FilterTypeDropdown handleAddFilter={handleAddFilter}/>*/}
                </RowWrapper>
                {handleShowAllProductsWarningCard(State.filters) && (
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
                                {labels.filters.not_in_list_warning_text}
                            </Text>
                        </RowWrapper>
                    </Card>
                )}
                {
                    showDrawer && <FilterInputSheet
                        drawerSaveLoading={{val: drawerSaveLoading, set: setDrawerSaveLoading}}
                        isCheckedAllFields={{val: isCheckedAllFields, set: setIsCheckedAllFields}}
                        error={{val: tempErrorsList, set: setTempErrorsList}}
                        checkAllFields={checkAllFields}
                        handleFilterFields={handleFIlterFields}
                        state={{val: tempFilter, set: setTempFilter}}
                        filterFields={tempFilter}
                        deleteFilter={deleteFilter}
                        keyValue={{val: keyValue, set: setKeyValue}}
                        drawer={{val: showDrawer, set: setShowDrawer}}
                    />
                }

                {State.filters.length > 0 ? (
                    <SectionFieldsWrapper extraStyles="!wdr-rbbt-gap-y-3">
                        {State.filters.map((filter: Filter, i: number) => (
                            <FilterContainer
                                key={i}
                                iterationKeyValue={i}
                                drawer={{val: showDrawer, set: setShowDrawer}}
                                handleOpenEditDrawer={handleOpenEditDrawer}
                                keyValue={keyValue}
                                errors={errorList}
                                filterFields={filter}
                                deleteFilter={deleteFilter}
                            />
                        ))}
                    </SectionFieldsWrapper>
                ) : (
                    <RowWrapper
                        extraStyles={
                            "wdr-rbbt-border wdr-rbbt-border-orange-light wdr-rbbt-rounded-md wdr-rbbt-p-3 wdr-rbbt-bg-orange-extra-light"
                        }
                    >
                        <Icon
                            icon={"info-circle"}
                            color={"wdr-rbbt-text-destructive"}
                            customClass={"wdr-info-icon"}
                        />
                        <Text
                            fontSize={"wdr-rbbt-text-[12px]"}
                            color={`wdr-rbbt-text-destructive`}
                        >
                            {labels.collection.empty_filter_warning}
                        </Text>
                    </RowWrapper>
                )}
                <FilterTypeDropdown
                    drawer={{val: showDrawer, set: setShowDrawer}}
                    handleAddFilter={handleAddFilter}
                    sidePosition={" wdr-rbbt-right-0"}
                />
            </ColWrapper>
        </Card>
    );
};

export default Filters;
