import "./webpack-public-path";
import "./styles/index.css";
import {createRoot} from "react-dom/client";
import App from "./App";

const target = document.getElementById("wfc-app");
if (target) {
    // Discount Rules' admin-ui CSS is scoped to this body class (as its own index.tsx sets it)
    document.body.classList.add("wdr-v3-admin-ui");
    createRoot(target).render(<App/>);
}
