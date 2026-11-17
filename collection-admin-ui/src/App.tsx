import {lazy, Suspense} from "react";
import {HashRouter, Navigate, Route, Routes} from "react-router-dom";
import {label, local} from "./helpers/local";

const Collections = lazy(() => import(/* webpackChunkName: "Collections" */ "./pages/Collections"));
const CollectionEdit = lazy(() => import(/* webpackChunkName: "CollectionEdit" */ "./pages/CollectionEdit"));

const App = () => (
    <div className="wdr-wrapper wdr-rbbt-bg-white wdr-rbbt-rounded-md wdr-rbbt-flex wdr-rbbt-flex-col wdr-rbbt-gap-y-5 wdr-rbbt-p-4">
        <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-between">
            <h1 className="wdr-rbbt-text-xl wdr-rbbt-font-semibold">
                {local().plugin_title} <span className="wdr-rbbt-text-sm wdr-rbbt-font-normal">v{local().version}</span>
            </h1>
            <a href={local().rules_url}>{label("back_to_rules")}</a>
        </div>
        <HashRouter>
            <Suspense fallback={<p>{label("loading")}</p>}>
                <Routes>
                    <Route path="/collections" element={<Collections/>}/>
                    <Route path="/collections/:id" element={<CollectionEdit/>}/>
                    <Route path="*" element={<Navigate to="/collections" replace/>}/>
                </Routes>
            </Suspense>
        </HashRouter>
    </div>
);

export default App;
