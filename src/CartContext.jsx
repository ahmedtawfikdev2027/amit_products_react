import { createContext, useReducer } from "react";

export const CartContext = createContext();

const cartReducer = (cart, action) => {
    switch (action.type) {
        case "add":
            if (cart.some((item) => item.id === action.product.id)) {
                return cart.map((item) =>
                    item.id === action.product.id ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [...cart, { ...action.product, qty: 1 }];
        case "remove":
            return cart.filter((item) => item.id !== action.id);
        case "clear":
            return [];
        default:
            return cart;
    }
};

export const CartProvider = ({ children }) => {
    const [cart, dispatch] = useReducer(cartReducer, []);

    return (
        <CartContext value={{ cart, dispatch }}>
            {children}
        </CartContext>
    );
};