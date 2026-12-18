import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../CartContext";
const Navbar = () => {
  const { cart } = useContext(CartContext);
const count = cart.reduce((sum, item) => sum + item.qty, 0);
    return (
        <nav className="navbar bg-light border-bottom">
            <div className="container">
                <Link className="navbar-brand" to="/">My Store</Link>
                <div className="d-flex flex-wrap gap-3">
                    <Link to="/">Products</Link>
                    <Link to="/add-product">Add product</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contactus">Contact Us</Link>
                    <Link to="/cart">Cart: {count}</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;