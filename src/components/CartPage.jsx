import { NavBar } from "./NavBar"
import { useCart } from "../contexts/CartContext"
import { Link } from "react-router"
const CartPage = () => {
    const { cart, setCart } = useCart()
    const handleRemove = (item) => {
        if(item.quantity > 1) {
            const newQuant = item.quantity - 1
            setCart((prevCart) => prevCart.map((i) => i === item ? {...i, quantity: newQuant} : i ))
        } else {
            setCart((prevCart) => prevCart.filter((i) => i !== item))
        }
    }
    const handleAddition = (item) => {
        const newQuant = item.quantity + 1
        setCart((prevCart) => prevCart.map((i) => i === item ? {...i, quantity: newQuant} : i ))
    }
    return (
        <div>
            <NavBar/>
            <h2>Items currently in your cart:</h2>
           { cart.map((item) => {
            return  <div>
                <Link to={`/item/${item.id}`}>
                    <div>{item.title}</div>
                    <img src={item.image} alt="" height={ "70px"} width={ "70px"}/>
                    <div>{item.price}</div>
                    <div>Quantity: {item.quantity} </div>
                        </Link>
                        <button onClick={ () => handleAddition(item)}>+</button>
                        <button onClick={ () => handleRemove(item)}>-</button>
                        <button onClick={ () => setCart((prevCart) => prevCart.filter((i) => i !== item))}>Remove</button>
            </div>
           })}
        </div>
    )
}

export { CartPage }