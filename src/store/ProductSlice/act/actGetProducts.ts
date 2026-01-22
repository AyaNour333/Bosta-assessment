import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { TProduct } from "../../../types/product.types";
import { axiosErrorHandler } from "../../../utils/axiosErrorHandler";

interface SortParams {
    sort?: "price" | "category";
    order?: "asc" | "desc";
    page: number;
    limit: number;
}
const actGetProducts = createAsyncThunk("ProductsSlice/actGetProducts",
    async (params: SortParams, thunkAPI) => {
        const { rejectWithValue } = thunkAPI;
        try {
            const response = await axios.get<TProduct[]>(`/products`);
            let data = response.data;
            const totalCount = data.length
            if (params?.order && params.sort) {
                const { sort, order} = params;
                // 1. SORTING
                data = [...data].sort((a, b) => {
                    const valueA = a[sort as keyof TProduct];
                    const valueB = b[sort as keyof TProduct];
                    if (typeof valueA === 'string' && typeof valueB === 'string') {
                        const comparison = valueA.localeCompare(valueB);
                        return order === "asc" ? comparison : -comparison;
                    }
                    if (typeof valueA === 'number' && typeof valueB === 'number') {
                        return order === "asc" ? valueA - valueB : valueB - valueA;
                    }
                    return 0;
                });
            }
            // 2. PAGINATION 
            const startIndex = (params.page - 1) * params.limit;
            const endIndex = startIndex + params.limit;
            return {data: data.slice(startIndex, endIndex), totalCount}
        } catch (error) {
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
);
export default actGetProducts