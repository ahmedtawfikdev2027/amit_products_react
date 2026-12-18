import { useState } from "react";
import axios from "axios";

const AddProduct = () => {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("https://dummyjson.com/products/add", {
            title,
            price: Number(price),
        })
            .then((response) => {
                console.log(response.data);
                setMessage(`Added ${response.data.title}, id: ${response.data.id}`);
            })
            .catch(() => setMessage("Could not add product"));
    };

    return (
    <form onSubmit={handleSubmit} className="col-md-6">
        <h2 className="mb-3">Add product</h2>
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
        <button type="submit" className="btn btn-primary">Add</button>
        <p className="mt-3">{message}</p>
    </form>
);
};

export default AddProduct;