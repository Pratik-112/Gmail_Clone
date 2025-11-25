import ApiCall from "../APIs/api"
import { useState } from "react";
import type { ApiUrlConfig } from "@/APIs/api.urls";

interface ApiState<T> {
    response: T | null;
    error: string;
    isLoading: boolean;
}

const useApi = <T = any> (urlObject: ApiUrlConfig)=>{
    const [response, setResponse] = useState<T | null>({})
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const call = async (payload : any, type : string = "") : Promise<void> =>{
        setIsLoading(true);
        setResponse(null);
        setError("");

        try{
            
           const res  = await ApiCall(urlObject, payload, type);

       
           setResponse(res.data);
        }
        catch(err:any){
            setError(err.message || "Unknown error")
        }
        finally{
            setIsLoading(false);
        }

    }

    return {call,response, error, isLoading }




}

export {
    useApi
};