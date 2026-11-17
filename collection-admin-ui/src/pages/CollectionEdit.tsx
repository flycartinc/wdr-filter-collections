import {Link, useParams} from "react-router-dom";
import {label} from "../helpers/local";

/** One collection: create (id 0) or edit (C3 fills it). */
const CollectionEdit = () => {
    const {id} = useParams();
    return (
        <div data-wfc-page="collection" data-wfc-id={id}>
            <Link to="/collections">← {label("title")}</Link>
            <h2 className="wdr-rbbt-text-lg wdr-rbbt-font-semibold">{label("collection")} #{id}</h2>
        </div>
    );
};

export default CollectionEdit;
