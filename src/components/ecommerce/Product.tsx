import { memo } from "react"
import type { TProduct } from "../../types/product.types"
import ViewDetailsBtn from "../universe.io/ViewDetails"
import { FaCartShopping } from "react-icons/fa6";
import { useAppDispatch } from "../../store/hooks";
import {addToCart} from "../../store/cart/cartSlice"

function Product({
    id,
    title,
    image,
    price,
    category
}:TProduct){
    const dispatch = useAppDispatch()
    return (
        <div className="pt-3 rounded-2xl text-center bg-[#EFEEF4]">
            <div className="flex justify-center py-[50px] relative group">
                <img
                    src={image}
                    alt={title}
                    className="w-[150px] h-[150px]"
                />
                <div className="w-10 h-10 absolute right-3 top-8 bg-white flex justify-center items-center 
                    opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 
                    transition-all duration-300 ease-in-out shadow-lg cursor-pointer"
                    onClick={()=>{
                        console.log("hello");
                        dispatch(addToCart(id))
                        
                    }}
                    >
                    <FaCartShopping size={20}/>
                </div>
            </div>
            <div className="px-3 py-[50px] flex flex-col justify-center rounded-b-2xl bg-[#EDEDED]">
                <h2 title={title}>{title.slice(0,30)}</h2>
                <h2 className="text-zinc-500 py-2 font-main">{category}</h2>
                <h3 className="text-zinc-500 pb-3">{price.toFixed(2)} EGP</h3>
                <ViewDetailsBtn
                className="mx-auto"
                id={id}
                />
            </div>
        </div>
    )
}

export default memo(Product) 