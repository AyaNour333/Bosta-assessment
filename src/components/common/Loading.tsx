import LottieHandler from "./LottieHandler"
import type { TLoading } from "../../types/shared.types"
import type { ReactNode } from "react"


type LoadingProps = {
    status: TLoading,
    error : string | null
    children : ReactNode
}

function Loading({status , error , children }:LoadingProps){
    if(status === "pending"){
        return <LottieHandler type="loading" message={`Loading...`}/>
    }
    if(status === 'failed'){
        return <LottieHandler type="error" message={error as string} className=""/>
    }
    return(
        <>{children}</>
    )
}

export default Loading