import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type { TProduct } from "../types/product.types"

export const useProductDetails = ()=>{
    const param = useParams()
    const navigate = useNavigate()
    const [product,setProduct] = useState<TProduct | null>(null)
    useEffect(()=>{
        const actGetProductDetails = async()=>{
        const response = await axios.get<TProduct>(`/products/${param.productId}`)
        setProduct(response.data)
    } 
        actGetProductDetails()
    },[param.productId])
    return{
        navigate,
        product
    }
}