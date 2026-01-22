import { createSlice } from "@reduxjs/toolkit";
import type { TProduct } from "../../types/product.types";
import type { TLoading } from "../../types/shared.types";
import actGetProducts from "./act/actGetProducts";
import actPostProduct from "./act/actPostProduct";

interface recordsState {
    records:TProduct[],
    totalCount: number,
    loading: TLoading,
    error: null | string
}

const initialState:recordsState = {
    records:[],
    totalCount: 0,
    loading: "idle",
    error: null
}
export const ProductsSlice = createSlice({
    initialState,
    name: "ProductSlice",
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(actGetProducts.pending,(state)=>{
            state.loading = "pending"
            state.error = null
        })
        builder.addCase(actGetProducts.fulfilled,(state,action)=>{
            state.loading = "succeeded"
            state.records = action.payload.data
            state.totalCount = action.payload.totalCount
        })
        builder.addCase(actGetProducts.rejected,(state,action)=>{
            state.loading = "failed"
            state.error = action.payload as string
        })
        builder.addCase(actPostProduct.pending,(state)=>{
            state.loading = "pending"
            state.error = null
        })
        builder.addCase(actPostProduct.fulfilled,(state)=>{
            state.loading = "succeeded"
        })
        builder.addCase(actPostProduct.rejected,(state,action)=>{
            state.loading = "failed"
            state.error = action.payload as string
        })
    }
})

export default ProductsSlice.reducer
export {actGetProducts,actPostProduct}