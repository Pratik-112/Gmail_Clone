import axios from "axios"
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import type { ApiUrlConfig } from "./api.urls";


    const API_URL = "http://localhost:5000";

    const ApiCall = async <T = any>(
        urlObject: ApiUrlConfig,
        payload: any,
        type: string = ""
    ): Promise<AxiosResponse<T>> => {

        const config: AxiosRequestConfig = {
            method: urlObject.method,
            url: `${API_URL}/${urlObject.endpoint}/${type}`,
            data: payload
        };
        
        console.log(config);

        return axios(config);
    }

    export default ApiCall;