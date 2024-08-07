import {RowWrapper, Text} from "../../common/Index";
import React, {useState} from "react";
import {useLabelsState} from "@/src/zustand";
import useClickOutside from "../../../hooks/useClickOutside";
import {Button} from "@/src/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

export interface FilterTypeDropdownProps {
    // show:{val:boolean,set: React.Dispatch<React.SetStateAction<boolean>>},
    handleAddFilter: (
        value: string,
        setShow: React.Dispatch<React.SetStateAction<boolean>>
    ) => void;
    drawer: {
        val: boolean,
        set: React.Dispatch<React.SetStateAction<boolean>>
    }
    sidePosition?: string;
}

export const FilterTypeDropdown: React.FC<FilterTypeDropdownProps> = ({
                                                                          handleAddFilter,
                                                                          drawer,
                                                                          sidePosition = " wdr-rbbt-right-0",
                                                                      }) => {
    const {labels} = useLabelsState();
    const [show, setShow] = React.useState(true);
    const [isButtonHovered, setIsButtonHovered] = useState<boolean>(false)
    const [isListHovered, setIsListHovered] = useState<boolean>(false)
    const [openDropDown, setOpenDropDown] = useState(false)
    const [clickOutsideRef] = useClickOutside(setShow);
    const [whichListHovered, setWhichListHovered] = useState<number>(0)

    return (
        <RowWrapper
            elementRef={clickOutsideRef}
            alignItems={"wdr-rbbt-items-center"}
            justifyContent={"wdr-rbbt-justify-end"}
            extraStyles={"wdr-rbbt-relative"}
        >
            <DropdownMenu open={openDropDown} onOpenChange={setOpenDropDown}>
                <DropdownMenuTrigger asChild>
                    <Button
                        onClick={() => setOpenDropDown(true)}
                        onMouseEnter={() => {
                            setIsButtonHovered(true)
                        }}
                        onMouseLeave={() => {
                            setIsButtonHovered(false)
                        }}
                        className="wdr-rbbt-flex wdr-rbbt-gap-2 focus-visible:!wdr-rbbt-ring-0 focus-visible:!wdr-rbbt-shadow-none"
                    >
                        <i className={`wfc- wfc-arrow-down ${isButtonHovered && 'wdr-rbbt-opacity-70'} wdr-rbbt-wdr-rbbt-bg-primary wdr-rbbt-text-white`}/>
                        {labels.common.add_filter}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {labels.select_options.filter_options.map(
                        (option: any, i: number) => {
                            return (
                                <DropdownMenuItem
                                    onMouseEnter={() => {
                                        setIsListHovered(true);
                                        setWhichListHovered(i)
                                    }}
                                    onMouseLeave={() => {
                                        setIsListHovered(false);
                                        setWhichListHovered(0)
                                    }}
                                    className={`!wdr-rbbt-p-2 wdr-rbbt-w-full wdr-rbbt-flex wdr-rbbt-justify-between ${!option.is_pro ? 'wdr-rbbt-cursor-not-allowed' : ''}`}
                                    key={i}
                                    onClick={() => {
                                        option.is_pro && option.value != "all_products" && drawer.set(true);
                                        option.is_pro && handleAddFilter(option.value, setShow);
                                    }}
                                >
                                    <div
                                        className={`wdr-rbbt-flex wdr-rbbt-gap-2`}>
                                        <Text
                                            fontSize={`wdr-rbbt-text-sm`}>
                                            {option.label}
                                        </Text>
                                        {!option.is_pro && (
                                            <Text
                                                fontSize={`wdr-rbbt-text-xs`}
                                                color={`wdr-rbbt-text-green-primary`}
                                                extraStyles={`wdr-rbbt-p-1 wdr-rbbt-w-max  wdr-rbbt-border wdr-rbbt-border-green-primary wdr-rbbt-rounded wdr-rbbt-bg-green-light `}
                                            >
                                                {labels.common.pro_text}
                                            </Text>
                                        )
                                        }
                                    </div>
                                    {option.is_pro && isListHovered && whichListHovered == i ?
                                        <div>
                                            <i className='wfc- wfc-arrow-line-right wdr-rbbt-text-primary wdr-rbbt-text-lg'/>
                                        </div> : ''
                                    }
                                </DropdownMenuItem>
                            );
                        }
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
        </RowWrapper>
    );
};
