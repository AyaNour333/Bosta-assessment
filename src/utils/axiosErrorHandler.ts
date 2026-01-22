import { isAxiosError } from "axios"

export const axiosErrorHandler = (error:unknown)=>{
    if(isAxiosError(error)){
        return(error.response?.data || error.response?.data.message || error.message)
    }else{
        console.log("unexpected error");
    }
}