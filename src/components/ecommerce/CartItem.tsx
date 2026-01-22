import { type TProduct } from "../../types/product.types";
import { memo } from "react";
import { cartItemRemove } from "../../store/cart/cartSlice";
import { useAppDispatch } from "../../store/hooks";

type CartItemProps = TProduct & {
    id: number; 
    quantity: number; 
    changeQuantityHandler : (id:number , quantity:number)=> void
}
function CartItem({id, title, image, price, quantity, changeQuantityHandler}: CartItemProps) {
    const dispatch = useAppDispatch();
    
    const renderOptions = Array(10).fill(0).map((_, idx) => {
        const val = ++idx;
        return <option value={val} key={val}>{val}</option>;
    });

    return (
        <div className="flex flex-col md:flex-row items-center justify-between border-b py-6 gap-4">
            <div className="flex items-center gap-6 flex-1">
                {/* Image Container */}
                <div className="w-24 h-24 flex-shrink-0 bg-white p-2 rounded-lg border">
                    <img src={image} alt={title} className="w-full h-full object-contain" />
                </div>

                {/* Info Container */}
                <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-bold text-gray-800 line-clamp-1">{title}</h2>
                    <h3 className="text-blue-600 font-semibold">{price.toFixed(2)} EGP</h3>
                    <button 
                        className="text-red-500 text-sm font-medium hover:underline w-fit mt-2"
                        onClick={() => dispatch(cartItemRemove(id))}
                    >
                        Remove Item
                    </button>
                </div>
            </div>

            {/* Quantity and Subtotal */}
            <div className="flex items-center gap-8">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Quantity</span>
                    <select 
                        value={quantity} 
                        onChange={(e) => changeQuantityHandler(id, +e.target.value)}
                        className="border rounded-md px-3 py-1 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {renderOptions}
                    </select>
                </div>
                
                <div className="text-right min-w-[100px]">
                    <span className="text-xs text-gray-500 block uppercase tracking-wider">Total</span>
                    <span className="font-bold text-gray-900">{(quantity! * price).toFixed(2)} EGP</span>
                </div>
            </div>
        </div>
    );
}

export default memo(CartItem) 