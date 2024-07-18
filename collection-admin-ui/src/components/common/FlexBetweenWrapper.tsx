import React from 'react';

const FlexBetweenWrapper = ({children}:React.PropsWithChildren) => {
    return <div className={`wdr-between-wrapper wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-between wdr-rbbt-gap-x-2 wdr-rbbt-w-full`}>{children}</div>
};

export default FlexBetweenWrapper;