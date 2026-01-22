import { useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { actGetProducts } from "../store/ProductSlice/ProductsSlice"

export const useProducts = ()=>{
    const dispatch = useAppDispatch()
    const { records,totalCount,loading,error } = useAppSelector(state => state.products)
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState<{sort?: "price" | "category", order?: "asc" | "desc"}>({});

    const LIMIT = 10;
    const totalPages = Math.ceil(totalCount / LIMIT);

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value === "") {
            // Default
            setSortConfig({}); 
        } else {
            const [sort, order] = value.split("-") as ["price" | "category", "asc" | "desc"];
            setSortConfig({ sort, order });
        }
        
        setCurrentPage(1); 
    };
    useEffect(() => {
        dispatch(actGetProducts({ 
        page: currentPage, 
        limit: LIMIT, 
        ...sortConfig 
    }));
    }, [dispatch,currentPage, sortConfig])
    return{
        records,
        loading,
        error,
        totalPages,
        currentPage,
        setCurrentPage,
        handleSortChange
    }
}