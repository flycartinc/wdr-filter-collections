import React from "react";
import {
    InputWrapper,
    SelectField,
    Text,
} from "@/src/components/common/Index";
import {Option} from "../../common/common.types";
import {FilterTypeProps} from "../CreateCollection.types";
import {
    getFilterFields,
    getFilterLoadOptions,
    handleFields,
    validateNumber,
} from "@/src/helpers/utils";
import {useLocalState} from "@/src/zustand/localState";
import {
    useFilterFields,
    useLabelsState,
} from "@/src/zustand";
import {Sheet, SheetContent, SheetHeader, SheetTitle} from "@/src/components/ui/sheet";
import {Button} from "@/src/components/ui/button";
import {Input} from '@/src/components/ui/input'
import {ClipLoader} from "react-spinners";
import {DialogTitle} from "@radix-ui/react-dialog";

const FilterInputSheet = ({
                              drawer,
                              filterFields,
                              deleteFilter,
                              state,
                              drawerSaveLoading,
                              error,
                              isCheckNotCompleted,
                              checkAllFields,
                              isCheckedAllFields,
                              keyValue,
                          }: FilterTypeProps) => {
    const [loading, setLoading] = React.useState(true);
    // const [inputFieldsJSON,setInputFieldsJSON] = React.useState<any>({});
    const {allFilterFields} = useFilterFields();
    const {localState} = useLocalState();
    // const {collectionState} = useRuleState();
    const {labels} = useLabelsState();
    const {collection_edit_nonce} = localState.nonce;
    const [show, setShow] = React.useState<boolean>(false);
    let type = filterFields?.type;
    const [searchValue, setSearchValue] = React.useState<string>("");

    const handleFieldChange = (value: any, field: string) => {
        let updatedState = handleFields(state.val, value, field);
        state.set(updatedState);
    };
    const getFilterName = (options: Option[], type: string) => {
        let filterName = "";
        options.map((filter: Option) => {
            if (filter.value === type) {
                filterName = filter.label;
            }
        });
        return filterName;
    };
    let inputFieldsJSON = getFilterFields(allFilterFields, type);

    React.useEffect(() => {
        // setInputFieldsJSON( getFilterFields(allFilterFields, type));
        let oldState: any = {...filterFields};
        Object.keys(inputFieldsJSON).map((fieldName: string) => {
            if (!Object.keys(oldState).includes(fieldName)) {
                oldState[fieldName] = inputFieldsJSON[fieldName].default;
            }
        });
        state.set(oldState);
        setLoading(false);
        return () => {
            state.set({});
            error.set({});
            drawer.set(false)
            keyValue.set(null)
            isCheckedAllFields.set(false)
            isCheckNotCompleted.set(true)
        }
    }, [drawer.val]);

    const getButtonText = () => {
        if (keyValue.val == null && !isCheckedAllFields.val) {
            return labels.common.save;
        } else if (keyValue.val == null && isCheckedAllFields.val) {
            return labels.common.saved;
        } else if (keyValue.val != null && !isCheckedAllFields.val) {
            return labels.common.update;
        } else if (keyValue.val != null && isCheckedAllFields.val) {
            return labels.common.updated;
        } else {
            return '';
        }
    };

    const setEmptyTempState = () => {
        state.set({});
        error.set({});
        drawer.set(false)
        keyValue.set(null)
        isCheckedAllFields.set(false)
    }

    React.useEffect(() => {
        setTimeout(() => {
            document.body.style.pointerEvents = 'none'
        }, 100)
        return () => {
            setTimeout(() => {
                document.body.style.pointerEvents = 'auto'
            }, 100)
        }
    }, [])

    return (
        <>
            <Sheet open={drawer.val} onOpenChange={drawer.set}>
                {
                    <>
                        {/*// loading ? <ShimmerLoader height={`wdr-rbbt-h-12`}/> :*/}
                        <SheetContent
                            aria-describedby="dialog-description"
                            className="!wdr-rbbt-bg-white wdr-rbbt-rounded-t-[10px] wdr-rbbt-h-full wdr-rbbt-w-30% !wdr-rbbt-max-w-30% ">
                            <div className="wdr-rbbt-absolute wdr-rbbt-cursor-pointer" onClick={setEmptyTempState}
                            >
                                <i className="wfc- wfc-close-circle !wdr-rbbt-text-xl wdr-rbbt-bg-white wdr-rbbt-relative wdr-rbbt-top-6 wdr-rbbt-right-16 wdr-rbbt-border wdr-rbbt-rounded-3xl wdr-rbbt-p-1"></i>
                            </div>
                            <div
                                className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-justify-between wdr-rbbt-h-full wdr-rbbt-p-6">
                                <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-6">
                                    <SheetHeader
                                        className="wdr-rbbt-flex wdr-rbbt-justify-between wdr-rbbt-items-center !wdr-rbbt-flex-row">
                                        <SheetTitle
                                            className={"wdr-rbbt-text-lg wdr-rbbt-text-primary !wdr-rbbt-font-bold wdr-rbbt-capitalize wdr-rbbt-tracking-wide wdr-rbbt-whitespace-nowrap wdr-rbbt-relative"}
                                        >
                                            {getFilterName(labels.select_options.filter_options, type)}
                                        </SheetTitle>
                                        <Button
                                            className=" wdr-rbbt-gap-3 focus-visible:!wdr-rbbt-ring-0 wdr-rbbt-flex wdr-rbbt-justify-center wdr-rbbt-items-center !wdr-rbbt-px-3 wdr-rbbt-w-[105px]"
                                            onClick={checkAllFields}
                                            disabled={drawerSaveLoading.val || !isCheckNotCompleted.val}
                                        >
                                            {drawerSaveLoading.val ? (
                                                <ClipLoader size={"20px"} color="white"></ClipLoader>) : ''}
                                            {isCheckedAllFields.val ?
                                                <i className="wfc- wfc-tick-circle wdr-rbbt-text-lg wdr-rbbt-text-secondary" /> : ''}
                                            {getButtonText()}
                                        </Button>
                                    </SheetHeader>
                                    <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-5">
                                        {Object.keys(inputFieldsJSON).map(
                                            (field: string, i: number) => {
                                                return (
                                                    <React.Fragment key={i}>
                                                        {inputFieldsJSON[field].type === "select" &&
                                                        inputFieldsJSON[field].is_searchable ? (
                                                            <div
                                                                className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-3">
                                                                <h3 className="wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-text-gray-600">
                                                                    {inputFieldsJSON[field].label}
                                                                </h3>
                                                                <InputWrapper
                                                                    width={"wdr-rbbt-w-full"}
                                                                    errorMessage={
                                                                        error && error.val[field]
                                                                    }
                                                                    // label={inputFieldsJSON[field].label}
                                                                >
                                                                    <SelectField
                                                                        error={error && error.val[field]}
                                                                        isClearable={true}
                                                                        placeholder={
                                                                            inputFieldsJSON[field].placeholder
                                                                        }
                                                                        isMulti={true}
                                                                        isAsyncSelect={true}
                                                                        loadOptions={(value: string) =>
                                                                            getFilterLoadOptions(
                                                                                value,
                                                                                type,
                                                                                collection_edit_nonce,
                                                                                "filters",
                                                                                setSearchValue
                                                                            )
                                                                        }
                                                                        onChange={(value: Option[]) => {
                                                                            handleFieldChange(
                                                                                value === null ? "" : [...value],
                                                                                field
                                                                            );
                                                                        }}
                                                                        customClassName={`wdr-${type}-${field}-${keyValue}`}
                                                                        value={state.val[field]}
                                                                        searchValue={searchValue}
                                                                    />
                                                                </InputWrapper>
                                                            </div>
                                                        ) : inputFieldsJSON[field].type === "select" ? (
                                                            <div
                                                                className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-3">
                                                                <h3 className="wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-text-gray-600">
                                                                    {inputFieldsJSON[field].label}
                                                                </h3>
                                                                <InputWrapper
                                                                    width={"wdr-rbbt-w-full"}
                                                                    errorMessage={
                                                                        error && error.val[field]
                                                                    }
                                                                    // label={inputFieldsJSON[field].label}
                                                                >
                                                                    <SelectField
                                                                        error={error && error.val[field]}
                                                                        value={state.val[field]}
                                                                        options={inputFieldsJSON[field].options}
                                                                        onChange={(value: Option) => {
                                                                            handleFieldChange(value, field);
                                                                        }}
                                                                        placeholder={
                                                                            inputFieldsJSON[field].placeholder
                                                                        }
                                                                        customClassName={`wdr-${type}-${field}-${keyValue} !wdr-rbbt-w-auto`}
                                                                    />
                                                                </InputWrapper>
                                                            </div>
                                                        ) : (
                                                            <div
                                                                className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-3">
                                                                {" "}
                                                                <h3 className="wdr-rbbt-text-sm wdr-rbbt-font-medium wdr-rbbt-text-gray-600">
                                                                    {inputFieldsJSON[field].placeholder}
                                                                </h3>
                                                                <InputWrapper
                                                                    errorMessage={
                                                                        error && error.val[field]
                                                                    }
                                                                    // label={inputFieldsJSON[field].label}
                                                                    width={"wdr-rbbt-w-full"}
                                                                >
                                                                    <Input
                                                                        onWheel={(e) => {
                                                                            if (inputFieldsJSON[field].type === "number") {
                                                                                (e.target as HTMLInputElement).blur();
                                                                            }
                                                                        }}
                                                                        placeholder={inputFieldsJSON[field].placeholder}
                                                                        className={error && error.val[field] && 'wdr-input-error'}
                                                                        value={validateNumber(state.val[field])}
                                                                        onChange={(e) => {
                                                                            handleFieldChange(e.target.value, field);
                                                                        }}
                                                                    />
                                                                </InputWrapper>
                                                            </div>
                                                        )}
                                                    </React.Fragment>
                                                );
                                            }
                                        )}
                                    </div>
                                </div>
                                <div className="wdr-rbbt-flex wdr-rbbt-justify-end">
                                    <Button
                                        className="wdr-rbbt-flex wdr-rbbt-justify-center focus-visible:!wdr-rbbt-ring-0 wdr-rbbt-w-[105px] wdr-rbbt-gap-3 !wdr-rbbt-px-3"
                                        onClick={checkAllFields} disabled={drawerSaveLoading.val || !isCheckNotCompleted.val}

                                    >
                                        {drawerSaveLoading.val ? (
                                            <ClipLoader size={"20px"} color="white"></ClipLoader>) : ''}
                                        {isCheckedAllFields.val ?
                                            <i className="wfc- wfc-tick-circle wdr-rbbt-text-lg wdr-rbbt-text-secondary" /> : ''}
                                        {getButtonText()}
                                    </Button>
                                </div>
                            </div>
                        </SheetContent>
                    </>
                }
            </Sheet>
        </>
    );
};

export default FilterInputSheet;
;
