import React, {PropsWithChildren} from 'react';
import {TextProps} from "./common.types";

const Text = ({
                  children,
                  color = "wdr-rbbt-text-light",
                  fontSize = "wdr-rbbt-text-xs lg:wdr-rbbt-text-sm",
                  fontWeight = "wdr-rbbt-font-medium",
                  fontStyle,
                  dangerouslySetInnerHTML,
                  click,
                  cursor = "",
                  extraStyles = "",
                  discountBarColor = "",
                  discountBarBgColor = "",
                  width,
                  tooltipTitle,
              }: TextProps & PropsWithChildren) => {
    return <p
        style={{
            color: discountBarColor,
            backgroundColor: discountBarBgColor,
        }}
        dangerouslySetInnerHTML={dangerouslySetInnerHTML}
        title={tooltipTitle}
        onClick={click}
        className={`${color} ${fontStyle} ${width} ${fontSize} ${fontWeight} ${cursor} ${extraStyles}`}
    >{children}</p>
};

export default Text;