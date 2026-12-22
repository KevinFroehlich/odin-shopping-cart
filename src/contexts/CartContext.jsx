import { createContext, useContext, useState } from "react";

const CartContext = createContext(null)

const CartProvider = ({ children, initialCart = [] }) => {
    const [ cart, setCart ] = useState(initialCart)

    return (
        <CartContext.Provider value={{ cart, setCart }}>
            { children }
        </CartContext.Provider>
    )
}

const useCart = () => useContext(CartContext)

export { CartProvider, useCart }