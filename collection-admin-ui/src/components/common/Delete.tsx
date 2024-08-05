import React from 'react';
import { DeleteProps } from "./common.types";
const Delete = ({ click, disabled, extraStyles, toolTipTitle }: DeleteProps) => {
    return <i title={toolTipTitle} onClick={disabled ? () => { } : click} className={`wdr wdrf-trash ${extraStyles} wdr-rbbt-text-red-primary wdr-rbbt-font-semibold  wdr-rbbt-text-base md:wdr-rbbt-text-lg ${disabled ? "wdr-rbbt-opacity-50 wdr-rbbt-cursor-not-allowed" : "wdr-rbbt-cursor-pointer"}`} />
};

export default Delete;