import React from "react";

interface AddRowProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
}

/**
 * Dashed full-width "add another" row — the single shape for adding a filter, a
 * condition, a gift filter or a range. Forwards its ref so it can be used
 * directly as a Radix dropdown/popover trigger.
 */
const AddRow = React.forwardRef<HTMLButtonElement, AddRowProps>(
    ({label, className = "", ...props}, ref) => (
        <button
            ref={ref}
            type="button"
            {...props}
            className={`wdr-rbbt-flex wdr-rbbt-h-10 wdr-rbbt-w-full wdr-rbbt-items-center wdr-rbbt-justify-center wdr-rbbt-gap-1.5 wdr-rbbt-rounded-control wdr-rbbt-border wdr-rbbt-border-dashed wdr-rbbt-border-border-dashed wdr-rbbt-text-[13px] wdr-rbbt-font-medium wdr-rbbt-text-link wdr-rbbt-transition-colors hover:wdr-rbbt-border-link hover:wdr-rbbt-bg-[#f7fafd] ${className}`}
        >
            <span aria-hidden>+</span>
            {label}
        </button>
    )
);
AddRow.displayName = "AddRow";

export default AddRow;
