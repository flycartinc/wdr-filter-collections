import React, {FC} from 'react';
import {HashRouter, Navigate, Route, Routes} from "react-router-dom";
import {PostRequest} from "./helpers/Request";
import {getJSONData} from './helpers/utils';
import {useLocalState} from "./zustand/localState";
import {useGetCollectionState, useLabelsState} from "./zustand";
import {LoadingAnimation} from "@/src/components/common";

const App: FC = () => {
    const {localState, setLocalState} = useLocalState();
    const {labels, setLabels} = useLabelsState();
    const [loading, setLoading] = React.useState<boolean>(true);
    const Collections = React.lazy(() => import(/* webpackChunkName: "Collections" */'./pages/collections/Collections'));
    const {collections, setCollections} = useGetCollectionState();
    const [totalCollections, setTotalCollections] = React.useState<string>("")
    let [pageCount, setPageCount] = React.useState(0);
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
        className={'wdr-wrapper wdr-rbbt-bg-white wdr-rbbt-rounded-md   wdr-rbbt-min-h-[95vh] wdr-rbbt-flex wdr-rbbt-w-full wdr-rbbt-flex-col wdr-rbbt-gap-y-2 2xl:wdr-rbbt-gap-y-2 wdr-rbbt-p-3 md:wdr-rbbt-p-4'}>
        {loading ? <LoadingAnimation height={"wdr-rbbt-h-75vh"}/> :
            <React.Suspense fallback={<LoadingAnimation height={"wdr-rbbt-h-75vh"}/>}>
                <HashRouter>
                    <Routes>
                        <Route path='/collections'
                               element={<Collections collections={{val: collections, set: setCollections}}
                                                     pageCount={{val: pageCount, set: setPageCount}}
                                                     totalCollections={{
                                                         val: totalCollections,
                                                         set: setTotalCollections
                                                     }}/>}/>
                        <Route path="/" element={<Navigate to="collections" replace/>}/>
                    </Routes>
                </HashRouter>
            </React.Suspense>
        }
    </div>);
}

export default App;