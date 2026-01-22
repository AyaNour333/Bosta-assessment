import { createSelector} from "@reduxjs/toolkit";
import type { RootState } from "../../index";

const getCartTotalQuantity = createSelector(
    (state:RootState)=>state.cart.items , 
    (items)=>{
        console.log("fire");
        const totalQuantity = Object.values(items).reduce(
            (acc , current)=> {
                return acc + current
            } , 0)
        return totalQuantity
})

export  {getCartTotalQuantity}