import {useLocation} from "react-router-dom";

/*
 * Loading states shaped like the screen that is coming (admin-ui common/ShimmerLoader, GroupShimmering, RuleEditSkeleton and
 * App.tsx ScreenSkeleton), so the page does not change shape when the data lands.
 */

const Bar = ({className = ""}: { className?: string }) => <div className={`wdr-shimmer wdr-rbbt-rounded ${className}`}/>;

/** admin-ui ShimmerLoader: one shimmering block, at least 44px high. */
const Shimmer = ({height = "wdr-rbbt-h-10", width = "wdr-rbbt-w-full"}: { height?: string; width?: string }) => (
    <div className={`wdr-shimmer wdr-rbbt-shadow-box ${height} ${width} wdr-rbbt-min-h-[44px] wdr-rbbt-rounded`}/>
);

/** The table while it loads: header band + rows (as the rules list). */
export const TableSkeleton = ({rows = 4}: { rows?: number }) => (
    <div className="wdr-rbbt-overflow-hidden wdr-rbbt-rounded-[10px] wdr-rbbt-border wdr-rbbt-border-border-soft" data-wfc-loading="">
        <Shimmer height="wdr-rbbt-h-10"/>
        <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-px">
            {Array.from({length: rows}, (_, i) => <Shimmer key={i} height="wdr-rbbt-h-[62px]"/>)}
        </div>
    </div>
);

const ListSkeleton = () => (
    <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-4">
        <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-between">
            <Shimmer height="wdr-rbbt-h-9" width="wdr-rbbt-w-72"/>
            <Shimmer height="wdr-rbbt-h-5" width="wdr-rbbt-w-32"/>
        </div>
        <div className="wdr-rbbt-flex wdr-rbbt-justify-end">
            <Shimmer height="wdr-rbbt-h-9" width="wdr-rbbt-w-[320px]"/>
        </div>
        <TableSkeleton/>
    </div>
);

/** Card shell: heading + description + its fields. */
const Card = ({children}: { children?: React.ReactNode }) => (
    <div className="wdr-rbbt-w-full wdr-rbbt-rounded-section wdr-rbbt-border wdr-rbbt-border-border-soft wdr-rbbt-bg-white wdr-rbbt-p-5">
        <Bar className="wdr-rbbt-h-4 wdr-rbbt-w-1/4"/>
        <Bar className="wdr-rbbt-mt-2 wdr-rbbt-h-3 wdr-rbbt-w-2/5"/>
        {children}
    </div>
);

/** The collection editor while it loads: back link + heading + the three buttons, Title card, Filters card with rows. */
export const EditSkeleton = () => (
    <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-4" data-wfc-loading="">
        <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-3">
            <Bar className="wdr-rbbt-h-4 wdr-rbbt-w-24"/>
            <Bar className="wdr-rbbt-h-[22px] wdr-rbbt-w-40"/>
            <div className="wdr-rbbt-ml-auto wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-gap-2">
                <Bar className="wdr-rbbt-h-9 wdr-rbbt-w-[66px] wdr-rbbt-rounded-control"/>
                <Bar className="wdr-rbbt-h-9 wdr-rbbt-w-[100px] wdr-rbbt-rounded-control"/>
                <Bar className="wdr-rbbt-h-9 wdr-rbbt-w-20 wdr-rbbt-rounded-control"/>
            </div>
        </div>
        <Card>
            <Bar className="wdr-rbbt-mt-4 wdr-rbbt-h-10 wdr-rbbt-w-full wdr-rbbt-rounded-control"/>
        </Card>
        <Card>
            <Bar className="wdr-rbbt-mt-4 wdr-rbbt-h-7 wdr-rbbt-w-80 wdr-rbbt-rounded-control"/>
            {[0, 1].map((i) => <Bar key={i} className="wdr-rbbt-mt-3 wdr-rbbt-h-[58px] wdr-rbbt-w-full wdr-rbbt-rounded-control"/>)}
            <Bar className="wdr-rbbt-mt-3 wdr-rbbt-h-10 wdr-rbbt-w-full wdr-rbbt-rounded-control"/>
        </Card>
    </div>
);

/** Lazy-chunk fallback: the skeleton of the screen the hash points at. */
export const ScreenSkeleton = () => /^\/collections\/\d+/.test(useLocation().pathname) ? <EditSkeleton/> : <ListSkeleton/>;
