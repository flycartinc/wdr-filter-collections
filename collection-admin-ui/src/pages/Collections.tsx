import {Link} from "react-router-dom";
import {label} from "../helpers/local";

/** The collection list (C3 fills it). */
const Collections = () => (
    <div className="wdr-rbbt-flex wdr-rbbt-items-center wdr-rbbt-justify-between" data-wfc-page="collections">
        <h2 className="wdr-rbbt-text-lg wdr-rbbt-font-semibold">{label("title")}</h2>
        <Link to="/collections/0" className="wdr-rbbt-rounded-md wdr-rbbt-bg-primary wdr-rbbt-px-4 wdr-rbbt-py-2 wdr-rbbt-text-white">
            {label("add_collection")}
        </Link>
    </div>
);

export default Collections;
