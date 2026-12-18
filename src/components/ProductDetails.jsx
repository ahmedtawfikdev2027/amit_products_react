import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [title, setTitle] = useState("");   // NEW
    const [price, setPrice] = useState("");   // NEW
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        setError("");

        axios.get(`https://dummyjson.com/products/${id}`)
            .then((response) => {
                setProduct(response.data);
                setTitle(response.data.title);   // NEW: fill the form
                setPrice(response.data.price);   // NEW: fill the form
            })
            .catch(() => setError("Product not found"))
            .finally(() => setLoading(false));
    }, [id]);

    // NEW
    const handleUpdate = (e) => {
        e.preventDefault();

        const changes = { title, price: Number(price) };

        axios.put(`https://dummyjson.com/products/${id}`, changes)
            .then(() => setProduct({ ...product, ...changes }))
            .catch(() => alert("Could not update product"));
    };

    if (loading) {
        return <h2>Loading ...</h2>;
    }
    if (error) {
        return <h2>{error}</h2>;
    }

 return (
    <div className="row g-4">
        <div className="col-md-5">
            <img src={product.thumbnail} className="img-fluid" alt={product.title} />
        </div>

        <div className="col-md-7">
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <h4>${product.price}</h4>

            <form onSubmit={handleUpdate} className="my-4">
                <h5>Edit product</h5>
                <label className="form-label w-100">
                    Title
                    <input
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </label>
                <label className="form-label w-100">
                    Price
                    <input
                        className="form-control"
                        type="number"
                        step="any"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </label>
                <button type="submit" className="btn btn-primary">Save</button>
            </form>

            <Link to={`/products/${Number(id) + 1}`}>Next product</Link>
        </div>
    </div>
);
};

export default ProductDetails;