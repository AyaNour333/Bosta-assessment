import axios from "axios";
import { type TProduct } from "../../../types/product.types";
import type { RootState } from "../../index";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosErrorHandler } from "../../../utils/axiosErrorHandler";


const actGetProductsByItems = createAsyncThunk(
    "cartSlice/actGetProductsByItems" , 
    async(_ , thunkAPI)=>{
        const {rejectWithValue , fulfillWithValue , getState , signal} = thunkAPI
        const {cart} = getState() as RootState
        const itemsId = Object.keys(cart.items) 
        if(!itemsId.length){
            return fulfillWithValue([]);
        }
        try{
            const productPromises = itemsId.map((id) =>
            axios.get<TProduct>(`/products/${id}`, { signal })
        );
        const responses = await Promise.all(productPromises);
        return responses.map((res) => res.data);
        }catch(error){
            return rejectWithValue(axiosErrorHandler(error))
        }
    })

export default actGetProductsByItems     