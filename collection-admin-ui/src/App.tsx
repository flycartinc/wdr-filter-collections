import {lazy, Suspense} from "react";
import {HashRouter, Navigate, Route, Routes} from "react-router-dom";
import ProBadge from "./components/ProBadge";
import {ScreenSkeleton} from "./components/Skeleton";
import {label, local} from "./helpers/local";

const Collections = lazy(() => import(/* webpackChunkName: "Collections" */ "./pages/Collections"));
const CollectionEdit = lazy(() => import(/* webpackChunkName: "CollectionEdit" */ "./pages/CollectionEdit"));

/** Free: collections are a Pro feature (v2 concept 8) — the page says so instead of the screens. */
const Locked = () => (
    <div className="wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-items-center wdr-rbbt-gap-3 wdr-rbbt-rounded-[10px] wdr-rbbt-border wdr-rbbt-border-border-soft wdr-rbbt-p-10 wdr-rbbt-text-center" data-wfc-locked="">
        <ProBadge text={label("pro")} extraStyles="!wdr-rbbt-self-center"/>
        <h2 className="wdr-rbbt-m-0 wdr-rbbt-text-lg wdr-rbbt-font-semibold wdr-rbbt-text-ink">{label("locked_title")}</h2>
        <p className="wdr-rbbt-m-0 wdr-rbbt-max-w-[480px] wdr-rbbt-text-sm wdr-rbbt-text-fg-soft">{label("locked_message")}</p>
        <a href={local().upgrade_url} target="_blank" rel="noopener noreferrer" data-wfc-upgrade=""
           className="wdr-rbbt-inline-flex wdr-rbbt-h-9 wdr-rbbt-items-center wdr-rbbt-rounded-row wdr-rbbt-bg-ink wdr-rbbt-px-4 wdr-rbbt-text-sm wdr-rbbt-text-white hover:wdr-rbbt-text-white">
            {label("upgrade")}
        </a>
    </div>
);

// id wdr-main: Discount Rules' admin-ui styles and its Radix portals are scoped to that root (index.css, lib/utils)
const App = () => (
    <div id="wdr-main" className="wdr-wrapper wdr-rbbt-mr-5 wdr-rbbt-mt-5 wdr-rbbt-bg-white wdr-rbbt-rounded-md wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-y-5 wdr-rbbt-p-6">
        <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-between wdr-rbbt-border-b wdr-rbbt-border-border-soft wdr-rbbt-pb-4">
            <h1 className="wdr-rbbt-m-0 wdr-rbbt-text-xl wdr-rbbt-font-semibold wdr-rbbt-text-ink">
                {local().plugin_title} <span className="wdr-rbbt-text-sm wdr-rbbt-font-normal wdr-rbbt-text-fg-help">v{local().version}</span>
            </h1>
            <a href={local().rules_url} className="wdr-rbbt-text-sm wdr-rbbt-text-link">{label("back_to_rules")}</a>
        </div>
        {local().is_pro ? (
            <HashRouter>
                <Suspense fallback={<ScreenSkeleton/>}>
                    <Routes>
                        <Route path="/collections" element={<Collections/>}/>
                        <Route path="/collections/:id" element={<CollectionEdit/>}/>
                        <Route path="*" element={<Navigate to="/collections" replace/>}/>
                    </Routes>
                </Suspense>
            </HashRouter>
        ) : <Locked/>}
    </div>
);

export default App;
