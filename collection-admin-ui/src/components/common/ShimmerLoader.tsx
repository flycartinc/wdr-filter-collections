import React from "react";
import {ShimmerLoaderProps} from "./common.types";

const ShimmerLoader = ({height = "wdr-rbbt-h-10", width = "wdr-rbbt-w-full"}: ShimmerLoaderProps) => {
    return (
        // <div className={`wdr-shimmer-loader ${height} ${width}`}>
        <div
            className={`wdr-shimmer wdr-rbbt-shadow-box ${height} ${width} wdr-rbbt-min-h-[44px] wdr-rbbt-rounded`}></div>
        // </div>
    );
};

export default ShimmerLoader;