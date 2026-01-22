import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosErrorHandler } from "../../../utils/axiosErrorHandler";
import axios from "axios";
import type { TProduct } from "../../../types/product.types";

const actPostProduct = createAsyncThunk("ProductsSlice/actPostProduct",
    async(formData:TProduct,thunkAPI)=>{
        const { rejectWithValue } = thunkAPI;
        try{
            const response = await axios.post(`/products`,formData)
            console.log(response.data);
            
            return response.data
        }catch (error) {
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
)


export default actPostProduct