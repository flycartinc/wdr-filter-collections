import React from 'react';
import {HeaderProps} from "@/src/pages/collections.types";

const CollectionTableField = ({
                                  children,
                                  colSpan,
                                  gap = "wdr-rbbt-gap-x-2"
                              }: HeaderProps & React.PropsWithChildren) => {
    return <div className={`wdr-collection-table-header wdr-rbbt-flex wdr-rbbt-${colSpan}   ${gap} wdr-rbbt-items-center  `}>
        {children}
    </div>
};

export default CollectionTableField;