import axios from "axios";

export const PostRequest = async (params: any, headers: any = "") => {
    if (headers === "") {
        headers = {
            "content-type": "multipart/form-data",
        };
        let formData = new FormData();
        if (params) {
            Object.keys(params).map((key) => {
                formData.append(key, params[key]);
            });
        }
        return await axios({
            method: "POST",
            url: "admin-ajax.php",
            data: formData,
            headers: headers,
        });

    }
}