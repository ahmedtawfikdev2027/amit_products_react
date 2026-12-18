import { useContext } from "react";
import { CartContext } from "../CartContext";

const Cart = () => {
    const { cart, dispatch } = useContext(CartContext);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cart.length === 0) {
        return <h2>Your cart is empty</h2>;
    }

    return (
        <>
            <h2 className="mb-3">Cart</h2>
            <table className="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map((item) => (
                        <tr key={item.id}>
                            <td>{item.title}</td>
                            <td>${item.price}</td>
                            <td>{item.qty}</td>
                            <td>
                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => dispatch({ type: "remove", id: item.id })}
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <h4>Total: ${total.toFixed(2)}</h4>
            <button className="btn btn-danger" onClick={() => dispatch({ type: "clear" })}>
                Clear cart
            </button>
        </>
    );
};

export default Cart;