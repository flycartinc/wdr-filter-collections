import React from 'react';
import {PageTitleContainerProps} from "./common.types";

const PageTitleContainer = ({
                                label,
                                fontSize = "wdr-rbbt-text-md md:wdr-rbbt-text-xl",
                                version,
                            }: PageTitleContainerProps) => {
    return <div
        className={`wdr-page-title wdr-rbbt-text-dark ${fontSize} wdr-rbbt-flex wdr-rbbt-gap-2 wdr-rbbt-items-baseline wdr-rbbt-font-semibold wdr-rbbt-tracking-wide`}>
        {label} {version && <span className={`wdr-rbbt-text-xs wdr-rbbt-font-medium wdr-rbbt-text-black-light`}>{version}</span>}
    </div>
};

export default PageTitleContainer;