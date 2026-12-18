import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import UserContext from "../UserContext";
import { CartContext } from "../CartContext";

const Products = () => {
    const name = useContext(UserContext);
    const { dispatch } = useContext(CartContext);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("https://dummyjson.com/products")
            .then((response) => setProducts(response.data.products))
            .catch(() => setError("Products not found"))
            .finally(() => setLoading(false));
    }, []);

    const deleteProduct = (id) => {
        axios.delete(`https://dummyjson.com/products/${id}`)
            .then(() => setProducts((prev) => prev.filter((product) => product.id !== id)))
            .catch(() => alert("Could not delete product"));
    };

    if (loading) {
        return <h2>Loading ...</h2>;
    }
    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <>
            <p>Hello, {name}</p>
            <h2 className="mb-3">Products</h2>
            <div className="row g-3">
                {products.map((product) => (
                    <div className="col-sm-6 col-lg-3" key={product.id}>
                        <div className="card h-100">
                            <img src={product.thumbnail} className="card-img-top" alt={product.title} />
                            <div className="card-body">
                                <h5>{product.title}</h5>
                                <p>${product.price}</p>
                                <div className="d-flex flex-wrap gap-2">
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => dispatch({ type: "add", product })}
                                    >
                                        Add to cart
                                    </button>
                                    <Link
                                        className="btn btn-outline-secondary btn-sm"
                                        to={`/products/${product.id}`}
                                    >
                                        Details
                                    </Link>
                                    <button
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={() => deleteProduct(product.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default Products;