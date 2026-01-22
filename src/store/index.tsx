import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from "./ProductSlice/ProductsSlice";
import cartSlice from "./cart/cartSlice";

export const store = configureStore({
    reducer:{           
        products: ProductsSlice,
        cart: cartSlice
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch