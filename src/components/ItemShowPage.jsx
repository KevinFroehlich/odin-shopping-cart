import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { NavBar } from "./NavBar"
import { useCart } from "../contexts/CartContext"



const ItemShowPage = () => {
    const [ product, setProduct ] = useState({title:"", price:"", description:"", category: "", rating: { rate:"", count:""}})
    const [ error, setError ] = useState(null)
    const { id } = useParams()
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
        alert("Item(s) added to cart.")
    }

    const url = `https://fakestoreapi.com/products/${id}`
  
     useEffect(() => {
            fetch(url)
            .then((res) =>
                res.json())
            .then((res) => 
                setProduct(res)
                )
            .catch((error) => setError(error) )
        }, [url])
    
    return (
        <>
            <NavBar/>
            <div className="show-item">
                <h2>{product.title}</h2>
                <img src={product.image} alt="" height={ "200px"} width={ "200px"} />
                <div><strong>Category:</strong> {product.category}</div>
                <div><strong>Description:</strong> {product.description}</div>
                <div> <strong>Rating:</strong> {product.rating.rate}</div>
                <div><strong>Price:</strong> {product.price}</div>
                <div>Quantity: {quantity}</div>
                <input type="number" min={ 1 } onChange={ (e) => setQuantity(e.target.value) } value={ quantity } />
                <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
                </div>
        </>

    )
}

export { ItemShowPage }