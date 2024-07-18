import React from "react";
import App from "./App";
import "./styles/index.css"
import {createRoot} from "react-dom/client";


let target = document.getElementById("wdr-filter-collection-main");
if (target) {
    let root = createRoot(target);
    root.render(<App/>);
} else {
    setTimeout(() => {
        target = document.getElementById("wdr-filter-collection-main");
        if (target) {
            let root = createRoot(target);
            root.render(<App/>);
        }
    }, 1000)
}

