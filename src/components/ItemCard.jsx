import { Link } from "react-router"
import { useCart } from "../contexts/CartContext"
import { useState } from "react"

const ItemCard = ({ item }) => {
    const { cart, setCart } = useCart()
    const [ quantity, setQuantity ] = useState(1)
    const handleAddToCart = (item) => {
        if(cart.some((i) => i.id === item.id)) {
            const newQuant = Number(cart.find((i) => item.id === i.id).quantity) + Number(quantity)
            console.log(quantity)
            setCart((prevCart) => prevCart.map((i) => i.id === item.id ? {...i, quantity: newQuant} : i ))
        } else {
            setCart((prevCart) => [...prevCart, { ...item, quantity: quantity}])
        }
        setQuantity(1)
        alert("Item(s) added to cart.")
    }
    return (
       <div className="item-card"> 
        <Link  to={`/item/${item.id}`}>
                <h3>{item.title} </h3>
                <img src={item.image} alt="" height={ "50px"} width={ "50px"} />
                <div> Category: {item.category}</div>
                <div>Price: {item.price}€</div>
            </Link>
            
            <div className="input-container">
                <input type="number" min={ 1 } onChange={ (e) => setQuantity(e.target.value) } value={ quantity } />
                <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
            </div>

        </div>
    )
}

export { ItemCard }