import React from "react";
import AsyncSelect from "react-select/async";
import {components as RSComponents} from "react-select";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/src/components/ui/select";
import {getWdrV3PortalContainer} from "@/src/lib/utils";
import {label} from "@/src/helpers/local";

export interface Option {
    label: string;
    value: string;
}

/**
 * The two selects the filter drawer needs, copied from admin-ui common/SelectField.tsx so they look and behave the same:
 * a Radix single select (In list / Not in list) and the async multi select (products, categories, … searched on the server,
 * debounced, picked ones greyed out, menu portalled into the open dialog).
 */
export const SingleSelect = ({value, options, onChange, error, placeholder}: {
    value: string;
    options: Option[];
    onChange: (value: string) => void;
    error?: string;
    placeholder?: string;
}) => (
    <div className="wdr-rbbt-inline-flex wdr-rbbt-max-w-full wdr-rbbt-min-w-0 wdr-rbbt-align-top wdr-rbbt-w-full">
        <Select onValueChange={onChange} value={value}>
            <SelectTrigger
                style={{height: "40px", minHeight: "40px"}}
                className={`${error ? "wdr-input-error" : ""} focus:!wdr-rbbt-border-2 focus:!wdr-rbbt-border-ink !wdr-rbbt-w-full wdr-rbbt-text-left focus:!wdr-rbbt-shadow-none focus:!wdr-rbbt-outline-none wdr-rbbt-overflow-hidden`}
            >
                <SelectValue
                    className="wdr-rbbt-block wdr-rbbt-max-w-full wdr-rbbt-overflow-hidden wdr-rbbt-text-ellipsis wdr-rbbt-whitespace-nowrap"
                    placeholder={placeholder ?? label("select")}
                />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {options.map((option) => (
                        <SelectItem key={String(option.value)} value={String(option.value)}>{option.label}</SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    </div>
);

const ChevronIndicator = (props: any) => (
    <RSComponents.DropdownIndicator {...props}>
        <i className="wdr wdrf-arrow-down wdr-rbbt-h-4 wdr-rbbt-w-4 wdr-rbbt-opacity-50" aria-hidden/>
    </RSComponents.DropdownIndicator>
);

// react-select names a chip's × from the formatted label; name it from the option's label
const NamedRemove = (props: any) => (
    <RSComponents.MultiValueRemove {...props}
                                   innerProps={{...props.innerProps, "aria-label": `Remove ${props.data?.label ?? "option"}`}}/>
);

export const AsyncMultiSelect = ({value, loadOptions, onChange, error, placeholder}: {
    value: Option[];
    loadOptions: (search: string) => Promise<Option[]>;
    onChange: (value: Option[]) => void;
    error?: string;
    placeholder?: string;
}) => {
    const [input, setInput] = React.useState("");
    // one request for the last keystroke only; every caller that queued meanwhile gets that result
    const latestLoad = React.useRef(loadOptions);
    latestLoad.current = loadOptions;
    const debouncedLoad = React.useMemo(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        let waiting: Array<(options: Option[]) => void> = [];
        return (search: string) => new Promise<Option[]>((resolve) => {
            waiting.push(resolve);
            if (timer) clearTimeout(timer);
            timer = setTimeout(async () => {
                const settle = waiting;
                waiting = [];
                const result = await latestLoad.current(search);
                settle.forEach((r) => r(result));
            }, 300);
        });
    }, []);
    // stored ids and loaded ids differ in type (number / string): compare as strings
    const isPicked = (option: Option) => value.some((v) => String(v.value) === String(option.value));
    const dedupe = (selected: readonly Option[]) =>
        selected.filter((item, i, all) => all.findIndex((o) => String(o.value) === String(item.value)) === i);
    const dialog = Array.from(document.querySelectorAll<HTMLElement>("[data-wdr-dialog-content='true']")).at(-1);

    return (
        <AsyncSelect<Option, true>
            className={`wdr-rbbt-w-full ${error ? "wdr-input-error" : ""} select-menu-outer`}
            noOptionsMessage={() => input.length < 2 ? label("enter_two_characters") : label("no_data")}
            loadOptions={debouncedLoad}
            value={value}
            isMulti
            closeMenuOnSelect={false}
            blurInputOnSelect={false}
            isOptionDisabled={isPicked}
            hideSelectedOptions={false}
            isOptionSelected={() => false}
            components={{DropdownIndicator: ChevronIndicator, MultiValueRemove: NamedRemove}}
            isClearable
            classNamePrefix={"wdr-rbbt-"}
            maxMenuHeight={200}
            minMenuHeight={10}
            menuPortalTarget={dialog ?? getWdrV3PortalContainer() ?? document.body}
            menuPosition="fixed"
            menuShouldBlockScroll={false}
            menuShouldScrollIntoView={false}
            placeholder={placeholder}
            onInputChange={(next) => {
                setInput(next ?? "");
                return next;
            }}
            styles={{
                option: (base, state) => ({
                    ...base,
                    padding: "8px 8px",
                    borderRadius: 6,
                    fontSize: 14,
                    backgroundColor: state.isFocused ? "#f6f7f8" : "white",
                    color: state.isDisabled ? "#9aa0a6 !important" : "#1d2327 !important",
                    cursor: state.isDisabled ? "not-allowed" : "default",
                }),
                control: (base, state) => ({
                    ...base,
                    minHeight: "40px",
                    height: "auto",
                    borderRadius: "8px",
                    borderColor: state.isFocused ? "#111418" : "#d5d7db",
                    borderWidth: state.isFocused ? "2px" : "1px",
                    boxShadow: "none",
                    "&:hover": {borderColor: state.isFocused ? "#111418" : "#d5d7db"},
                }),
                menu: (base) => ({
                    ...base,
                    zIndex: 999999,
                    borderRadius: 8,
                    border: "1px solid #e3e5e8",
                    boxShadow: "0 8px 24px rgba(17, 20, 24, 0.08)",
                    overflow: "hidden",
                }),
                menuPortal: (base) => ({...base, zIndex: 999999}),
                indicatorSeparator: () => ({display: "none"}),
                dropdownIndicator: (base) => ({...base, padding: "0 12px 0 4px", color: "#1d2327"}),
                placeholder: (base) => ({...base, margin: 0, color: "#9aa0a6", fontSize: 14}),
                menuList: (base) => ({...base, padding: 4}),
                clearIndicator: (base) => ({...base, padding: 3}),
                valueContainer: (base, state) => ({
                    ...base,
                    padding: state.hasValue ? "2px 8px !important" : "2px 12px !important",
                    gap: "6px",
                    maxHeight: "150px",
                    overflowY: "auto",
                }),
                input: (base) => ({
                    ...base,
                    margin: 0,
                    padding: 0,
                    // WP admin's input reset (30px min-height, line-height 2) would push the control past 40px
                    "& input": {minHeight: 0, height: "auto", margin: 0, padding: 0, lineHeight: "20px", border: 0, boxShadow: "none"},
                }),
                multiValue: (base) => ({
                    ...base,
                    maxWidth: "none",
                    margin: 0,
                    height: 26,
                    alignItems: "stretch",
                    borderRadius: 6,
                    backgroundColor: "#f3f4f6",
                    overflow: "hidden",
                }),
                multiValueLabel: (base) => ({
                    ...base,
                    whiteSpace: "nowrap",
                    padding: "0 8px 0 10px",
                    fontSize: 13,
                    lineHeight: "26px",
                    fontWeight: 500,
                    color: "#1d2327",
                }),
                multiValueRemove: (base) => ({
                    ...base,
                    width: 26,
                    padding: 0,
                    borderRadius: 0,
                    borderLeft: "1px solid #e3e5e8",
                    justifyContent: "center",
                    color: "#3c434a",
                    cursor: "pointer",
                    "& svg": {width: 14, height: 14},
                    ":hover": {backgroundColor: "#b32d2e", color: "#ffffff"},
                }),
            }}
            onChange={(selected) => onChange(dedupe(selected ?? []))}
        />
    );
};
