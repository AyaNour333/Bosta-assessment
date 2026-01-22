import { actGetProductsByItems, cartItemChangeQuantity, cleanCartProductsFullInfo} from "../store/cart/cartSlice"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { useCallback, useEffect } from "react"

function useCart(){
    const dispatch = useAppDispatch()
    const {items , productsFullInfo , loading , error} = useAppSelector(state => state.cart)
    useEffect(()=>{
        const promise = dispatch(actGetProductsByItems())
        return ()=> {
            dispatch(cleanCartProductsFullInfo())
            promise.abort()
        }
    },[dispatch])
    
    const products = productsFullInfo.map(el => ({...el , quantity: items[String(el.id)]||0}))
    const changeQuantityHandler = useCallback((id:number , quantity:number)=>{
        dispatch(cartItemChangeQuantity(({id , quantity})))
    }, [dispatch])
    return {
        loading , 
        error , 
        products , 
        changeQuantityHandler ,
    }
}

export default useCart