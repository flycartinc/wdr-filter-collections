import React, { PropsWithChildren } from "react";
import { SectionFieldsProps } from "../../components/common/common.types";

const SectionFieldsWrapper = ({
                                  width = "wdr-rbbt-w-full",
                                  extraStyles = "",
                                  padding = "",
                                  children,
                              }: SectionFieldsProps & PropsWithChildren) => {
    return (
        <div
            className={`wdr-section-field-container ${width} ${padding} wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-y-2  ${extraStyles}`}
        >
            {children}
        </div>
    );
};

export default SectionFieldsWrapper;
