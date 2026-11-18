import React from 'react';

/**
 * The "PRO" / "Upgrade to PRO" pill on every locked feature.
 *
 * Fill + border + coloured label, the same construction as the info and success
 * badges — not a gradient, and no glow. Violet is reserved for this one purpose,
 * so a locked feature never reads as a warning (that is the caution family).
 */

interface ProBadgeProps {
    text: string;
    extraStyles?: string;
}

const ProBadge: React.FC<ProBadgeProps> = ({text, extraStyles = ""}) => {
    return (
        <div
            className={`wdr-rbbt-inline-flex wdr-rbbt-h-fit wdr-rbbt-shrink-0 wdr-rbbt-self-start wdr-rbbt-items-center wdr-rbbt-gap-1 wdr-rbbt-rounded-full wdr-rbbt-border wdr-rbbt-border-pro-border wdr-rbbt-bg-pro-fill wdr-rbbt-px-2 wdr-rbbt-py-[3px] wdr-rbbt-text-[11px] wdr-rbbt-font-semibold wdr-rbbt-text-pro wdr-rbbt-pointer-events-none wdr-rbbt-w-max ${extraStyles}`}
        >
            <i className="wdr wdrf-pro wdr-rbbt-text-[12px] wdr-rbbt-leading-none wdr-rbbt-text-pro-solid" aria-hidden/>
            <span className="wdr-rbbt-leading-none wdr-rbbt-tracking-wider wdr-rbbt-uppercase"
                  style={{paddingTop: '1px'}}>{text}</span>
        </div>
    );
};

export default ProBadge;
