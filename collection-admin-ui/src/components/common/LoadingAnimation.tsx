import React from 'react';
import {LoadingAnimationProps} from "./common.types";
import {ColWrapper} from "@/src/components/common/Index";


const LoadingAnimation = ({height=""}:LoadingAnimationProps) => {
    return <ColWrapper
        height={height}
        alignItems={"wdr-rbbt-items-center"}
        justifyContent={"wdr-rbbt-justify-center"}>
        <div className="wdr-loader"></div>
    </ColWrapper>
};

export default LoadingAnimation;