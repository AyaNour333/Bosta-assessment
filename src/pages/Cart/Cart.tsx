import Heading from "../../components/common/Heading"
import Loading from "../../components/common/Loading"
import LottieHandler from "../../components/common/LottieHandler"
import CartItem from "../../components/ecommerce/CartItem"
import useCart from "../../hooks/useCart"
import type { TProduct } from "../../types/product.types"

type CartItemProps = TProduct & {
    id: number; 
    quantity: number; 
    changeQuantityHandler : (id:number , quantity:number)=> void
}
function Cart() {
    const {loading,error,products,changeQuantityHandler} = useCart()
    return (
        <div className="py-20 h-lvh container px-12 mx-auto">
        <Heading title= "Cart"/>
        <Loading status={loading} error={error}>
            {products.length? 
            <>
            {products.map(product => <CartItem key={product.id} 
            {...product as CartItemProps} 
            changeQuantityHandler={changeQuantityHandler}
            />)}
            </> : <LottieHandler type='empty' message="Your cart is empty"/>}
        </Loading>
        </div>
    )
}

export default Cart