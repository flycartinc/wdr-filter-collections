import React, {PropsWithChildren} from 'react';
import {PageWrapperProps} from "./common.types";

const PageWrapper = ({
                         children,
                         bgColor = "",
                         customClassName
                     }: PageWrapperProps & PropsWithChildren) => {
    return <div
        className={`${customClassName} ${bgColor} wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-y-2 2xl:wdr-rbbt-gap-y-3 w-full `}>
        {children}
    </div>
};

export default PageWrapper;