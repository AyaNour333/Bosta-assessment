import Product from "../../components/ecommerce/Product"
import Heading from "../../components/common/Heading"
import Loading from "../../components/common/Loading"
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import AddProductBtn from "../../components/universe.io/AddProduct"
import LottieHandler from "../../components/common/LottieHandler"
import { useProducts } from "../../hooks/useProducts";
import { FaCartShopping } from "react-icons/fa6";
import { memo } from "react";
import { Link } from "react-router-dom";

function Products() {
    const {
        records,
        loading,
        error,
        totalPages,
        currentPage,
        setCurrentPage,
        handleSortChange
    } = useProducts()
    return (
        <div className="container mx-auto px-12 py-10"> 
            <div className="flex justify-between items-center">
                <Heading title="Home"/>
                <Link to="/cart" className="flex items-center cursor-pointer">
                    <FaCartShopping size={20}/>
                    <p className="text-xl font-main ml-2">Cart</p>
                </Link>
            </div>
            <div style={{backgroundImage: 'url("https://i.pinimg.com/1200x/30/3a/cd/303acd22d48f0f40bdb33257bc73396a.jpg")'}} 
            className="bg-no-repeat bg-cover mb-[60px] h-[500px]"
            ></div>
            <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-3">
                    <label htmlFor="sort" className="font-semibold text-gray-700">Sort By:</label>
                    <select 
                        id="sort"
                        onChange={handleSortChange}
                        className="border border-gray-300 rounded-lg px-4 py-2 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        <option value="">Default</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="category-asc">Category: A to Z</option>
                        <option value="category-desc">Category: Z to A</option>
                    </select>
                </div>
                <AddProductBtn/>
            </div>
            <Loading status={loading} error={error}>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {records? records.map((record) => (
                        <Product key={record.id} {...record} />
                    )): <LottieHandler type='empty' message="Your product list is empty"/>}
                </div>
                <div className="flex justify-center mt-10 gap-4">
                    <button 
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(p => p - 1)}
                        className="flex flex-row-reverse items-center gap-2"
                    >
                        Prev
                        <FaArrowLeft/>
                    </button>
                    <div className="flex justify-center items-center w-10 h-10 border-gray-400 border">
                        <span className="text-gray-800 text-[20px]">{currentPage}</span>
                    </div>
                    <button 
                        disabled={currentPage >= totalPages}
                        onClick={() => setCurrentPage(p => p + 1)}
                        className="flex flex-row-reverse items-center gap-2"
                    >
                        Next
                        <FaArrowRight/>
                    </button>
                </div>
            </Loading>
        </div>
    )
}

export default memo(Products) 