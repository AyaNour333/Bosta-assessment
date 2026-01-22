import { Provider } from "react-redux"
import Products from "./pages/Products/Products"
import { store } from "./store"
import { Route, Routes } from "react-router-dom"
import ProductDetails from "./pages/ProductDetails/ProductDetails"
import AddProduct from "./pages/AddProduct/AddProduct"
import Cart from "./pages/Cart/Cart"

function App() {
  return(
    <Provider store={store}>
      <div>
        <Routes>
          <Route path="/" element={<Products/>}/>
          <Route path="/products/:productId" element={<ProductDetails/>}/>
          <Route path="/addProduct" element={<AddProduct/>}/>
          <Route path="/cart" element={<Cart/>}/>
        </Routes>
      </div>
    </Provider>
  )
}

export default App
