import React, { PropsWithChildren } from 'react';
import { InputWrapperProps } from "./common.types";
import { InputDescription, RowWrapper,Small, Text } from "./Index";
import { useLabelsState } from "../../zustand";

const InputWrapper = ({
                          label,
                          desc,
                          width = "wdr-rbbt-w-1/2",
                          errorMessage,
                          children,
                          warningDesc,
                          descStyles,
                          extraStyles,
                          span = "",
                          readDocs,
                          isOptional = false,
                      }: PropsWithChildren & InputWrapperProps) => {

    const { labels } = useLabelsState();

    return <div
        className={`wdr-input-wrapper-container ${span} ${width} ${extraStyles}  wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-y-2 wdr-rbbt-justify-start ${errorMessage && 'wdr-rbbt-gap-y-2'}`}>
        {label && <RowWrapper alignItems={"wdr-rbbt-items-center"}>
            <Text fontWeight={"wdr-rbbt-font-medium"} fontSize={"wdr-rbbt-text-sm lg:wdr-rbbt-text-sm"}
                  color={"wdr-rbbt-text-dark"}>{label} {isOptional &&
                <Small color={"wdr-rbbt-text-extra-light"}>{labels.common.optional_text}</Small>}</Text>
        </RowWrapper>}
        {children}
        {errorMessage && <InputDescription errorMessage={errorMessage} color={"wdr-rbbt-text-red-primary"}
                                           desc={errorMessage} />}
        <InputDescription color={`wdr-rbbt-text-light ${descStyles}`} desc={desc} readDocs={readDocs} />
        {/*{desc || errorMessage && <InputDescription errorMessage={errorMessage} color={errorMessage ? "wdr-rbbt-text-red-primary" : "wdr-rbbt-text-light"}*/}
        {/*                           desc={errorMessage ? errorMessage : desc}/>}*/}
        {warningDesc &&
            <InputDescription errorMessage={warningDesc} color={"wdr-rbbt-text-warning"} desc={warningDesc} />}

    </div>
};

export default InputWrapper;