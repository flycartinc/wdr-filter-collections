import React from 'react';
import {GroupShimmeringProps} from "./common.types";
import {ShimmerLoader} from "./index";

const GroupShimmering: React.FC<GroupShimmeringProps> = ({
                                                             listData = "5",
                                                             height = "wdr-rbbt-h-full",
                                                             dataHeight,
                                                             width = "wdr-rbbt-w-full",
                                                             gap = "wdr-rbbt-gap-2",
                                                             dataWidth = "wdr-rbbt-w-full",
                                                             extraStyles,
                                                         }) => {
    const getArrayValue = (value: string) => {
        let arr = [];
        for (let i = 0; i <= parseInt(value); i++) {
            arr.push({id: i});
        }
        return arr;
    }

    return <div
        className={` wdr-rbbt-w-full wdr-rbbt-flex-col  ${height} wdr-rbbt-flex wdr-rbbt-items-start ${extraStyles}  ${gap}`}>
        {
            getArrayValue(listData).map((item) => {
                return <ShimmerLoader key={item.id} height={dataHeight} width={dataWidth}/>

            })
        }
    </div>
};

export default GroupShimmering;