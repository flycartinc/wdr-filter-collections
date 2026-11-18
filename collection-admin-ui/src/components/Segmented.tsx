
interface SegmentedOption {
    value: string;
    label: string;
}

interface SegmentedProps {
    options: SegmentedOption[];
    value: string;
    onChange: (value: string) => void;
    /** Names the group for screen readers (e.g. "Match mode"). */
    label?: string;
    className?: string;
}

/** Single-select segmented control (conditions match mode, yes/no switches). */
const Segmented = ({options, value, onChange, label, className = ""}: SegmentedProps) => (
    <div
        role="radiogroup"
        aria-label={label}
        className={`wdr-rbbt-inline-flex wdr-rbbt-rounded-control wdr-rbbt-bg-subtle wdr-rbbt-p-[3px] ${className}`}
    >
        {options.map((option) => {
            const selected = option.value === value;
            return (
                <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onChange(option.value)}
                    className={`wdr-rbbt-rounded-chip wdr-rbbt-px-3 wdr-rbbt-py-1 wdr-rbbt-text-xs wdr-rbbt-transition-colors ${
                        selected
                            ? "wdr-rbbt-bg-surface wdr-rbbt-font-semibold wdr-rbbt-text-fg wdr-rbbt-shadow-segment"
                            : "wdr-rbbt-font-medium wdr-rbbt-text-fg-muted hover:wdr-rbbt-text-fg"
                    }`}
                >
                    {option.label}
                </button>
            );
        })}
    </div>
);

export default Segmented;
