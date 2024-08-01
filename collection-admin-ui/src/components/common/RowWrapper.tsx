import React from 'react';
import { RowProps } from "./common.types";

const RowWrapper = ({
                        children,
                        onMouseEnter,
                        onMouseLeave,
                        alignItems = "wdr-rbbt-items-start",
                        justifyContent,
                        gap = "wdr-rbbt-gap-x-2",
                        width = "wdr-rbbt-w-full",
                        click,
                        extraStyles = "",
                        span = "",
                        height = "wdr-rbbt-h-full",
                        customClassName,
                        elementRef,
                    }: RowProps & React.PropsWithChildren) => {
    return <div
        ref={elementRef}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={click}
        className={`wdr-row-wrapper ${customClassName} ${span} wdr-rbbt-flex ${alignItems} ${gap} ${width} ${justifyContent} ${extraStyles} ${height}`}>{children}</div>
};
export default RowWrapper;