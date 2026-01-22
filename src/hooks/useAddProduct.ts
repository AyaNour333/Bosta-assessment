import { useEffect, useState } from "react"
import axios from "axios"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { actPostProduct } from "../store/ProductSlice/ProductsSlice"
import type { TProduct } from "../types/product.types"


export const useAddProduct = ()=>{
    const dispatch = useAppDispatch()
    const [categories , setCategories] = useState<string[]>([])
    const [showSuccess , setShowSuccess] = useState(false)
    const {loading,error} = useAppSelector(state=>state.products)

    const [formData, setFormData] = useState({
        title: "",
        price: 0,
        description: "",
        category: "",
        image: "", 
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value,
        }));
    };

    const handleSubmitProduct = (e: React.FormEvent) => {
        e.preventDefault(); 
        dispatch(actPostProduct(formData as TProduct)).unwrap()
        .then(()=>{
            setShowSuccess(true)
            setFormData({ title: "", price: 0, description: "", category: "", image: "" })
        })
    };
    useEffect(()=>{
        const getCategories = async()=>{
            const response = await axios.get<string[]>(`/products/categories`)
            setCategories(response.data)
        }
        getCategories()
    },[])
    useEffect(()=>{
        if (!showSuccess) {
            return
        }
        if (showSuccess) {
        const timer = setTimeout(() => {
            setShowSuccess(false)
        }, 8000);
        return () => clearTimeout(timer)
    }
    },[showSuccess])
    return{
        categories,
        showSuccess,
        formData,
        loading,
        error,
        setCategories,
        setFormData,
        setShowSuccess,
        handleChange,
        handleSubmitProduct
    }
}