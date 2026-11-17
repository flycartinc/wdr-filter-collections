import "./webpack-public-path";
import "./styles/index.css";
import {createRoot} from "react-dom/client";
import App from "./App";

const target = document.getElementById("wfc-app");
if (target) createRoot(target).render(<App/>);
