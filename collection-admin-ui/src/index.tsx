import React from "react";
//import App from "./App";
import "./styles/index.css"
import {createRoot} from "react-dom/client";


let target = document.getElementById("wdr-filter-collection-main");
if (target) {
    let root = createRoot(target);
    root.render(<>Hiii</>);
} else {
    setTimeout(() => {
        target = document.getElementById("wdr-filter-collection-main");
        if (target) {
            let root = createRoot(target);
            root.render(<>Hiii 2</>);
        }
    }, 1000)
}

