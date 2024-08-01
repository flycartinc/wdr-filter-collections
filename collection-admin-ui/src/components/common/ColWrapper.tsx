import React, { PropsWithChildren } from 'react';
import { ColWrapperProps } from "./common.types";

const ColWrapper = ({
                        onMouseEnter,
                        onMouseLeave,
                        children,
                        gapY = "md:wdr-rbbt-gap-y-3 wdr-rbbt-gap-y-2",
                        width = "wdr-rbbt-w-full",
                        alignItems = "",
                        justifyContent = "",
                        height = "",
                        display = "wdr-rbbt-flex",
                        extraStyles = "",
                        click,
                        customClassName,
                        elementRef,
                    }:
                        ColWrapperProps & PropsWithChildren
    ) => {
        return <div
            ref={elementRef}
            onClick={click}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={`wdr-col-wrapper ${customClassName} ${display} wdr-rbbt-flex-col  ${gapY} ${width} ${alignItems} ${justifyContent} ${height} ${extraStyles}`}>
            {children}
        </div>
    }
;

export default ColWrapper;