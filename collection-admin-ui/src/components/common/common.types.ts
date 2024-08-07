
export type TrashFunction = (id: string[] | string, status?: string) => void;
export type DuplicateFunction = (id: string[] | string) => void;
export type BulkDeleteFunction = (status: string, ids: string[]) => void;

interface ValuesType {
    show: boolean;
    setShow: React.Dispatch<React.SetStateAction<boolean>>;
    id: string;
    ids: string[];
    action: TrashFunction | BulkDeleteFunction | DuplicateFunction;
    message: string;
    ok: string;
    cancel: string;
    title: string;
    status: string;
}

export interface LoadingAnimationProps {
    height?: string;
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


export interface InputWrapperProps {
    label?: string,
    desc?: string,
    warningDescForLabel?:string,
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

export interface DeleteProps {
    click: () => void,
    disabled?: boolean;
    extraStyles?: string;
    toolTipTitle?: string;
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

export interface SectionTitleDescProps {
    desc?: string;
    title: string;
    isOptional?: boolean;
    extraStyles?: string;
}

export interface InputDescriptionProps {
    desc?: string;
    color?: string;
    errorMessage?: string;
    readDocs?: any;
    extraStyles?:any
}

export interface PageTitleContainerProps {
    label: string,
    fontSize?: string,
    version?: string,
}
export interface SectionFieldsProps {
    width?: string;
    extraStyles?: string;
    padding?: string;
}

export interface SmallProps {
    color?: string,
    fontSize?: string,
    fontWeight?: string,
    click?: () => void,
    cursor?: string,
    extraStyles?: string,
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

export interface PaginationProps {
    handlePageClick: (data: any) => void;
    pageCount: number;
    limit?: number;
    forcePage?: number,
    loading: boolean;
}

export interface CollectionStatus {
    label: string;
    value: string;
};

export interface ShimmerLoaderProps {
    width?: string;
    height?: string;
}

export interface TextProps {
    color?: string,
    fontSize?: string,
    dangerouslySetInnerHTML?:any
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

export interface PageWrapperProps {
    bgColor?: string,
    customClassName: string,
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

export interface GroupShimmeringProps {
    listData?: any;
    height?: string;
    dataHeight?: string;
    width?: string;
    gap?: string;
    dataWidth?: string;
    extraStyles?: string;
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

export interface Option {
    label: string;
    value: string;
    is_pro?: string;
}

export enum ToggleSwitchValues {
    Active = "active",
    Draft = `draft`,
}

export interface AlertDialogProps {
    values?: ValuesType;
}