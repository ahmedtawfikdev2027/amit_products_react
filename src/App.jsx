// replace the Users import
import Products from "./components/Products";
import UserContext from "./UserContext"
import About from "./components/About"
import { Route, Routes } from "react-router-dom"
import ContactUs from "./components/ContactUs"
import NotFound from "./components/NotFound";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductDetails from "./components/ProductDetails";
import AddProduct from "./components/AddProduct";
import Cart from "./components/Cart";

function App() {


  return (
<UserContext value="AMIT ...">
  <Navbar />
  <div className="container py-4">
    <Routes>
      <Route path="/" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/add-product" element={<AddProduct />} />
     <Route path="/cart" element={<Cart />} />
      <Route path="/about" element={<About />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </div>
</UserContext>
  )
}


export default App
