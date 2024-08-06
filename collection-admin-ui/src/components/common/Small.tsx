import React, { PropsWithChildren } from 'react';
import { SmallProps } from "./common.types";
const Small = ({
                   children,
                   color = "wdr-rbbt-text-light",
                   fontSize = "wdr-rbbt-text-[11px] ",
                   fontWeight = "wdr-rbbt-font-normal",
                   click,
                   cursor = "",
                   extraStyles,
               }: SmallProps & PropsWithChildren) => {
    return <span
        onClick={click}
        className={`${color} ${fontSize} ${fontWeight} ${cursor} ${extraStyles}`}
    >{children}</span>
};

export default Small;