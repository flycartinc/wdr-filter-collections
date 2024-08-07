import {ColWrapper, RowWrapper, Small, Text} from "./Index";
import React from "react";
import {SectionTitleDescProps} from "./common.types";
import {useLabelsState} from "../../zustand";

const SectionTitleDescContainer: React.FC<SectionTitleDescProps> = ({title,desc,isOptional=false,extraStyles}) => {
    const {labels}=useLabelsState();
    return (
        <ColWrapper width={""} gapY={"wdr-rbbt-gap-y-1"} extraStyles={extraStyles}>
            {<RowWrapper alignItems={"wdr-rbbt-items-center"}><Text color={"wdr-rbbt-text-dark"}
                                                                    fontSize={"wdr-rbbt-text-sm md:wdr-rbbt-text-base"}
                                                                    fontWeight={"wdr-rbbt-font-bold"}>
                {title}
            </Text>
                {isOptional && <Small color={"wdr-rbbt-text-extra-light"}>{labels.common.optional_text}</Small>}
            </RowWrapper>}
            {desc && <Text color={"wdr-rbbt-text-light"}>
                {desc}
            </Text>}
        </ColWrapper>
    );
};
export default SectionTitleDescContainer;