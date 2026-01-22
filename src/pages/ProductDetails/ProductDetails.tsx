import Heading from "../../components/common/Heading"
import { FaArrowLeft } from "react-icons/fa6";
import { useProductDetails } from "../../hooks/useProductDetails";

function ProductDetails() {
    const {navigate,product} = useProductDetails()
    if (!product) {
        return <div className="text-white">Loading product details...</div>;
    }
    return (
        <div className=" py-20 h-lvh container px-12 mx-auto">
            <FaArrowLeft 
            size={30} 
            className="mb-5 hover:text-gray-500 transition-colors duration-300" 
            onClick={()=>navigate(`/`)}
            />
            <Heading title="Product Details"/>
            <div className="container mx-auto p-12 mt-3 flex flex-col md:flex-row items-center gap-4 shadow-lg rounded-xl">
                <div className="bg-[#EEEEF4] w-full md:w-1/2 flex justify-center items-center py-20 rounded-xl">
                    <img className="w-[250px] h-[250px]" src={product.image} alt="" />
                </div>
                <div className="w-full md:w-1/2 text-center md:text-left">
                    <h2 className="text-2xl font-bold" title={product.title}>{product.title}</h2>
                    <h3 className="text-zinc-500 pt-3">{product.description}</h3>
                    <h3 className="text-zinc-500 py-3"><span className="font-bold">category: </span>{product.category}</h3>
                    <h3 className="text-zinc-500 font-bold">{product.price.toFixed(2)} EGP</h3>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails