import { type TProduct } from '../../types/product.types'

type CartSubtotalPriceProps = {
    products: TProduct[]
} 

function CartSubtotalPrice({products}:CartSubtotalPriceProps){
    const subtotal = products.reduce((acc , el)=>{
        if(el.quantity && typeof el.quantity === "number"){
            return acc + (el.price * el.quantity)
        }else{
            return acc
        }
    },0)
    return (
        <>
        <div className="">
            <span>Subtotal: </span>
            <span>{subtotal.toFixed(2)}EGP</span>
        </div>
        <div className="">
            <span></span>
            <span>
                <button className='bg-gray-600'>
                    Place Order
                </button>
            </span>
        </div>
        </>
    )
}

export default CartSubtotalPrice