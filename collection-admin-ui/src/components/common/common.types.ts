import React from "react";

export interface TabProps {
    label: string;
    path: string;
    icon: string;
}

// @ts-ignore
export type TrashFunction = (id: string[] | string, status?: string) => void;
export type DuplicateFunction = (id: string[] | string) => void;
export type BulkActionFunction = (status: string, ids: string[]) => void;
export type MultiDeleteFunction = (ids: string[]) => void;

interface ValuesType {
    show: boolean;
    setShow: React.Dispatch<React.SetStateAction<boolean>>;
    id: string;
    ids: string[];
    action: TrashFunction | BulkActionFunction | DuplicateFunction;
    message: string;
    ok: string;
    cancel: string;
    title: string;
    status: string;
}

export interface AlertDialogProps {
    values?: ValuesType;
}


export interface PageTitleContainerProps {
    label: string,
    fontSize?: string,
    version?: string,
}

export interface IconProps {
    icon: string;
    fontSize?: string,
    fontWeight?: string,
    color?: string,
    opacity?: string,
    width?: string,
    show?: string,
    extraStyles?: string,
    click?: () => void,
    customClass: string;
    cursor?: string;
    tooltipTitle?: string;
}

export type ButtonProps = {
    bgColor?: string;
    textStyle?: string;
    padding?: string;
    icon?: React.ReactNode | null;
    others?: string;
    click: (() => void);
    outline?: boolean;
    outlineStyle?: string;
    disabled?: boolean;
    title?: string;
    shadow?: boolean;
    id?: string;
    extraStyle?: string;
    borderRadius?: string;
    customClassName: string;
    width?: string;
    height?: string;
    elementRef?: any;
    fontWeight?: string;
}

export interface Option {
    label: string;
    value: string;
    is_pro?: string;
}

export interface FeedbackProps {
    showFeedbackDialog: {
        val: boolean,
        set: React.Dispatch<React.SetStateAction<boolean>>
    }
}

export interface RuleStatus {
    label: string;
    value: string;
};

export interface InputWrapperProps {
    label?: string,
    desc?: string,
    warningDescForLabel?: string,
    label_desc?: string,
    width?: string | undefined,
    errorMessage?: string;
    warningDesc?: string;
    span?: string;
    extraStyles?: string;
    readDocs?: any;
    descStyles?: string;
    isOptional?: boolean;
    label_readDocs?: any;
}

export interface InputDescriptionProps {
    desc?: string;
    color?: string;
    errorMessage?: string;
    readDocs?: any;
    extraStyles?: any
}

export interface DropdownProps {
    options: Option[];
    value: string;
    handleDropDownClick: (item: Option) => void;
    label?: string;
    width?: string;
    position?: string;
}

export interface LoadingAnimationProps {
    height?: string;
}

export enum ToggleSwitchValues {
    Active = "active",
    Draft = `draft`,
}

export interface ToggleWrapperProps {
    label?: string,
    desc?: string,
    isActive: boolean,
    click: () => void;
    customClassName: string
    readDocs?: any;
    errorMessage?: string;
    isCard?: boolean;
}

export interface ToggleSwitchProps {
    isActive: boolean;
    click: () => void;
}

export interface DeleteProps {
    click: () => void,
    disabled?: boolean;
    extraStyles?: string;
    toolTipTitle?: string;
}

export interface TextProps {
    color?: string,
    fontSize?: string,
    dangerouslySetInnerHTML?: any
    fontWeight?: string,
    click?: (e: any) => void,
    cursor?: string,
    extraStyles?: string,
    discountBarColor?: string,
    discountBarBgColor?: string,
    width?: string;
    fontStyle?: string;
    tooltipTitle?: string;
}

export interface SmallProps {
    color?: string,
    fontSize?: string,
    fontWeight?: string,
    click?: () => void,
    cursor?: string,
    extraStyles?: string,
}

export interface PageWrapperProps {
    bgColor?: string,
    customClassName: string,
}

export interface SectionProps {
    customClassName: string,
    border?: string,
    padding?: string;
    gap?: string;
    extraStyles?: string;
    width?: string;
}

export interface ColWrapperProps {
    gapY?: string,
    width?: string,
    onMouseEnter?: any,
    onMouseLeave?: any;
    alignItems?: string,
    justifyContent?: string,
    height?: string,
    extraStyles?: string,
    display?: string,
    click?: () => void;
    customClassName?: string,
    elementRef?: any;
}

export type RowProps = {
    gap?: string,
    onMouseEnter?: any,
    onMouseLeave?: any;
    alignItems?: string,
    justifyContent?: string;
    click?: () => void,
    extraStyles?: string,
    customClassName?: string;
    span?: string;
    elementRef?: any;
} & Pick<ColWrapperProps, 'height' | "display" | 'width'>

export interface InputProps {
    placeHolder?: string,
    type?: any,
    value?: any,
    required?: boolean,
    onChange: (e: any) => void,
    textColor?: string,
    border?: string,
    others?: string,
    onfocus?: (e: any) => void | null,
    onblur?: (e: any) => void | null,
    min?: any,
    max?: any,
    error?: boolean,
    customClassName: string,
    padding?: string,
    onKeyDown?: (e: any) => void,
    height?: string,
    disabled?: boolean,
    width?: string,
    extraStyles?: string,
    elementRef?: any,
    onWheel?: (e: any) => void;
}

export interface SelectProps {
    options?: any,
    readonly?: boolean,
    // groupedOptions?: GroupedOption[]
    width?: string | undefined,
    menuPlacement?: string,
    isSearchable?: boolean,
    isMulti?: boolean,
    isDisabled?: boolean,
    placeholder?: string;
    onChange?: (value: any) => void;
    value?: string | string[] | Option[],
    customClassName: string,
    isClearable?: boolean,
    isGrouped?: boolean;
    isAsyncSelect?: boolean;
    loadOptions?: any;
    searchValue?: string;
    error?: boolean;
    nestedSelectItems?: boolean
}

export interface PaginationProps {
    handlePageClick: (data: any) => void;
    pageCount: number;
    limit?: number;
    forcePage?: number,
    loading: boolean;
}

export interface SectionFieldsProps {
    width?: string;
    extraStyles?: string;
    padding?: string;
}

export interface LabelFieldWrapperProps {
    width?: string;
    label: string
}

export interface ShimmerLoaderProps {
    width?: string;
    height?: string;
}

export interface SectionTitleDescProps {
    desc?: string;
    title: string;
    isOptional?: boolean;
}

export interface GroupedOption {
    label: string;
    options: Option[];
}

export interface GroupShimmeringProps {
    listData?: any;
    height?: string;
    dataHeight?: string;
    width?: string;
    gap?: string;
    dataWidth?: string;
    extraStyles?: string;
}

export interface ImageProps {
    image?: string;
    height?: string;
    width?: string;
    objectFit?: string;
    alt?: string;
    extraStyles?: string;
}

export interface WarningCardProps {
    warningText?: string;
    extraStyles?: string;
    icon?: string;
}