import React from 'react';
import { Option, SelectProps } from './common.types';
import makeAnimated from 'react-select/animated';
import { getValueFromOptions } from "../../helpers/utils";
import AsyncSelect from "react-select/async";
import { useLabelsState } from "../../zustand";
import {
    Select as CustomSelect,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    SelectGroup
} from '@/src/components/ui/select';
import Select from 'react-select';

export interface GroupedOption {
    label: string;
    options: Option[];
}

const SelectField = ({
                         readonly = false,
                         nestedSelectItems = false,
                         options,
                         width = "wdr-rbbt-w-full",
                         isMulti = false,
                         isDisabled = false,
                         menuPlacement = "auto",
                         placeholder,
                         onChange,
                         isSearchable = true,
                         value,
                         isClearable = false,
                         customClassName,
                         isGrouped = false,
                         isAsyncSelect = false,
                         loadOptions = [],
                         searchValue = "",
                         error = false,
                     }: SelectProps) => {
    const { labels } = useLabelsState();
    const commonLabels = labels.common;
    //@ts-ignore

    const getOptionDisabled = (option: any) => option.is_pro === false;
    return !isAsyncSelect && !isMulti && !nestedSelectItems ?
        <CustomSelect onValueChange={onChange} value={value as string}
        >
            <SelectTrigger
                className={`focus:!wdr-rbbt-ring-offset-0 ${error && 'wdr-input-error'} focus:!wdr-rbbt-border-primary focus:!wdr-rbbt-border-0 focus:!wdr-rbbt-rounded-md wdr-rbbt-flex wdr-rbbt-gap-2 xl:wdr-rbbt-w-max wdr-rbbt-w-auto ${customClassName}`}>
                <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {
                        options.map((group: any) => (
                            <SelectItem key={group.label} value={group.value}>
                                {group.label}
                            </SelectItem>
                        ))
                    }
                </SelectGroup>
            </SelectContent>
        </CustomSelect>
        : isAsyncSelect ?
            <AsyncSelect
                className={`${customClassName}  ${width} ${error && "wdr-input-error"} select-menu-outer focus-within:!wdr-rbbt-ring-offset-0 focus-within:!wdr-rbbt-border-primary focus-within:!wdr-rbbt-border-2 focus-within:!wdr-rbbt-rounded-md`}
                noOptionsMessage={searchValue?.length < 2 ? () => commonLabels.enter_two_character_text : () => commonLabels.no_data_text}
                loadOptions={loadOptions}
                value={value}
                isDisabled={readonly}
                isMulti={isMulti}
                isSearchable={isSearchable}
                getOptionLabel={(e: any) => e.label}
                getOptionValue={(e: any) => e.value}
                isClearable={isClearable}
                classNamePrefix={"wdr-rbbt-"}
                maxMenuHeight={200}
                minMenuHeight={10}
                placeholder={placeholder}
                styles={{
                    control: base => ({
                        ...base,
                        minHeight: "40px !important"
                    }),
                    dropdownIndicator: base => ({
                        ...base,
                        padding: 3
                    }),
                    clearIndicator: base => ({
                        ...base,
                        padding: 3
                    }),
                    // multiValue: base => ({
                    //     ...base,
                    //     backgroundColor: "white"
                    // }),
                    valueContainer: base => ({
                        ...base,
                        padding: '0px 6px !important'
                    }),
                    input: base => ({
                        ...base,
                        margin: 0,
                        padding: 0
                    })
                }}
                theme={(theme) => ({
                    ...theme,
                    borderRadius: 6,
                    colors: {
                        ...theme.colors,
                        primary25: "222.2 47.4% 11.2%",
                        primary: '222.2 47.4% 11.2%',
                    },
                })}
                onChange={onChange!}
                components={makeAnimated()}
            /> : <Select
                isDisabled={readonly}
                isMulti={isMulti}
                className={`select-menu-outer focus:!wdr-rbbt-ring-offset-0 ${error && 'wdr-input-error'} focus:!wdr-rbbt-border-primary focus:!wdr-rbbt-border-0 focus:!wdr-rbbt-rounded-md ${customClassName}`}
                defaultValue={getValueFromOptions(value, options, isGrouped!, isMulti)!}
                onChange={onChange}
                placeholder={placeholder}
                options={options}
                styles={{
                    option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isSelected ? 'black' : 'white',
                    })
                }}
                theme={(theme) => ({
                    ...theme,
                    borderRadius: 6,
                    colors: {
                        ...theme.colors,
                        primary25: "222.2 47.4% 11.2%",
                        primary: '222.2 47.4% 11.2%',
                    },
                })}
            />
};

export default SelectField;