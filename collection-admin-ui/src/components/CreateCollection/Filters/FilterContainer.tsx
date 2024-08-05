import React from "react";
import {
    Icon,
    InputDescription,
    RowWrapper,
    Text,
} from "@/src/components/common/Index";
import { Option } from "../../common/common.types";
import { FilterInputProps } from '../CreateCollection.types';
import {
    useFilterFields,
    useLabelsState,
} from "@/src/zustand";
import { Card } from "@/src/components/ui/card";
import { Badge } from "../../ui/badge";/*  */
import Delete from "../../common/Delete";
import {getFilterFields} from "@/src/helpers/utils";

const FilterContainer = ({
                             filterFields,
                             deleteFilter,
                             keyValue,
                             handleOpenEditDrawer,
                             drawer,
                             errors,
                             iterationKeyValue,
                         }: FilterInputProps) => {
    const { allFilterFields } = useFilterFields();
    const { labels } = useLabelsState();
    let type = filterFields?.type;
    const commonLabels = labels.common;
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
    return (
        <div className=" wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-2">
            <Card key={iterationKeyValue}
                  className={`wdr-rbbt-p-3 ${errors.includes(`filters.${iterationKeyValue}.value`) ? '!wdr-rbbt-border-red-500' : ''}  !wdr-rbbt-shadow wdr-rbbt-drop-shadow-sm wdr-rbbt-relative ${iterationKeyValue == keyValue ? 'wdr-rbbt-border-orange-light !wdr-rbbt-bg-[#F7F3EE] wdr-rbbt-border-2' : ''}`}>
                <div className="wdr-rbbt-flex wdr-rbbt-justify-between wdr-rbbt-items-center wdr-rbbt-gap-4">
                    <RowWrapper extraStyles='wdr-rbbt-gap-x-6'>
                        <div className=" wdr-rbbt-w-[120px]">
                            <Text
                                fontSize={"wdr-rbbt-text-sm"}
                                extraStyles={`wdr-rbbt-font-semibold wdr-rbbt-filter-type !wdr-rbbt-w-inherit wdr-rbbt-capitalize wdr-rbbt-tracking-wide wdr-rbbt-whitespace-nowrap wdr-rbbt-relative`}
                                color={"wdr-rbbt-text-primary"}
                            >
                                {getFilterName(labels.select_options.filter_options, type)}
                            </Text>
                        </div>
                        {Object.keys(inputFieldsJSON).map((field: string, i: number) => {
                            return (
                                <div className=" wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-3" key={i}>
                                    <div className=" wdr-rbbt-flex wdr-rbbt-gap-1.5 wdr-rbbt-flex-wrap">
                                        {Array.isArray(filterFields.value) && field !== "method" ? (
                                            filterFields.value.map((value: any, index) => <Badge
                                                key={index}>{value.label}</Badge>)
                                        ) : (
                                            <Text
                                                fontSize={"wdr-rbbt-text-sm"}
                                                width={"wdr-rbbt-w-[120px]"}
                                                extraStyles={`wdr-rbbt-font-medium wdr-rbbt-capitalize wdr-rbbt-tracking-wide wdr-rbbt-whitespace-nowrap wdr-rbbt-relative wdr-rbbt-flex wdr-rbbt-gap-1`}
                                                color={"wdr-rbbt-text-primary"}
                                            >
                                                {Array.isArray(inputFieldsJSON[field].options) &&
                                                    inputFieldsJSON[field].options.find((option: any) => option.value === (filterFields as any)[field])?.label}
                                            </Text>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </RowWrapper>
                    <div className="wdr-rbbt-flex wdr-rbbt-gap-4 wdr-rbbt-items-center">
                        {type !== "all_products" && (
                            <Icon
                                customClass=""
                                click={() => handleOpenEditDrawer(iterationKeyValue)}
                                icon="edit"
                                tooltipTitle={commonLabels.edit_text}
                                extraStyles={`wdr-rbbt-text-primary wdr-rbbt-font-semibold wdr-rbbt-cursor-pointer wdr-rbbt-text-base md:wdr-rbbt-text-lg wdr-rbbt-border wdr-rbbt-rounded-md wdr-rbbt-p-2`}
                            />
                        )}
                        <Delete
                            toolTipTitle={commonLabels.delete_text}
                            click={() => deleteFilter(iterationKeyValue)}
                            extraStyles={` wdr-rbbt-text-red-primary wdr-rbbt-font-semibold wdr-rbbt-cursor-pointer wdr-rbbt-text-base md:wdr-rbbt-text-lg wdr-rbbt-border wdr-rbbt-rounded-md wdr-rbbt-p-2`}
                        />
                    </div>
                </div>
            </Card>
            <RowWrapper>
                {errors.includes(`filters.${iterationKeyValue}.value`) &&
                    <InputDescription errorMessage={"This field contains errors"} color={"wdr-rbbt-text-red-primary"}
                                      desc={labels.common.field_error} />}
            </RowWrapper>
        </div>
    );
};

export default FilterContainer;
