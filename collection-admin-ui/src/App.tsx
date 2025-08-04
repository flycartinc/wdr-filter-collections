import React, {FC} from 'react';
import {HashRouter, Navigate, Route, Routes} from "react-router-dom";
import {PostRequest} from "./helpers/Request";
import {getJSONData} from './helpers/utils';
import {useLocalState} from "./zustand/localState";
import {useLabelsState, usePathState} from "./zustand";
import LoadingAnimation from "@/src/components/common/LoadingAnimation";
import CreateCollection from "@/src/components/CreateCollection/CreateCollection";
import PageTitleContainer from "@/src/components/common/PageTitleContainer";
import {Toaster} from "@/src/components/ui/toaster";

const Collections = React.lazy(() => import("@/src/pages/Collections"));

const App: FC = () => {
    const {setLocalState} = useLocalState();
    const {setLabels} = useLabelsState();
    const {path}=usePathState()
    const [loading, setLoading] = React.useState<boolean>(true);
    const {localState}=useLocalState()

    const getLocalData = async (params: { action: string }) => {
        let res = await PostRequest(params);
        let resJSON = getJSONData(res?.data);
        if (resJSON.success) {
            setLocalState(resJSON.data);
            let labelParams = {
                wfc_nonce: resJSON.data.nonce.collection_list_nonce,
                action: "wfc_get_labels",
            }
            let labelsRes = await PostRequest(labelParams);
            let resJSONLabel = getJSONData(labelsRes?.data);
            setLabels(resJSONLabel?.data)
        }
        setLoading(false);
    }

    React.useEffect(() => {
        let params = {
            action: "wfc_local_data",
        }
        getLocalData(params)
    }, [])


    return (<div
        className={'wdr-wrapper wdr-rbbt-bg-white wdr-rbbt-rounded-md wdr-rbbt-gap-y-5 wdr-rbbt-min-h-[95vh] wdr-rbbt-flex wdr-rbbt-w-full wdr-rbbt-flex-col 2xl:wdr-rbbt-gap-y-2 wdr-rbbt-p-3 md:wdr-rbbt-p-4'}>
        <Toaster richColors expand={true} theme={"dark"} duration={1000}/>
            {loading ? <LoadingAnimation height={"wdr-rbbt-h-75vh"}/> :
            <React.Suspense fallback={<LoadingAnimation height={"wdr-rbbt-h-75vh"}/>}>
                <div className="wdr-toast-notification"></div>
                <HashRouter>
                    {path == "/collections" &&
                        <PageTitleContainer label={localState.plugin_title} version={`v${localState.version}`}/>}
                    <Routes>
                        <Route path='/collections'
                               element={<Collections/>}/>
                        <Route path='/collections/:collection_id'
                               element={<CreateCollection/>}/>
                        <Route path="/" element={<Navigate to="collections" replace/>}/>
                    </Routes>
                </HashRouter>
            </React.Suspense>
        }
    </div>);
}

export default App;