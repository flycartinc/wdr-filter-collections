import React from 'react';
import {Text} from "./Index";
import {InputDescriptionProps} from "./common.types";
import Icon from "./Icon";

const InputDescription = ({
                              desc,
                              color = "wdr-rbbt-text-extra-light",
                              errorMessage,
                              readDocs,
                              extraStyles
                          }: InputDescriptionProps) => {

    return <div className='wdr-rbbt-flex wdr-rbbt-gap-2 wdr-rbbt-items-center'>
        {errorMessage && <Icon icon={"info-circle"} color={color} customClass={"wdr-info-icon"}/>}
        <Text
            // fontStyle={"wdr-rbbt-italic"}
            fontSize={"wdr-rbbt-text-[10px] lg:wdr-rbbt-text-xs"} color={color} extraStyles={extraStyles}>{desc} {readDocs}</Text>
    </div>
};

export default InputDescription;