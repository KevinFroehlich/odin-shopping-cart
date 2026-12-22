import { useEffect, useState } from "react"
import { NavBar } from "./NavBar"

import { ItemCard } from "./ItemCard"


const StorePage = ( { setCart }) => {
    const [ products, setProducts ] = useState([])
    const [ error, setError ] = useState(null)

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/')
        .then((res) =>
            res.json())
        .then((res) => 
            setProducts(res)
            )
        .catch((error) => setError(error) )
    }, [])

    return (
        <div>
            <NavBar/>
            <h1>Not a Rainforest Store</h1>
            <div id="item-container">
                { products.map((product) =>
                    {return (
                        <ItemCard item={ product } setCart={ setCart } key={ product.id}/>
                    )}
                )}
            </div>
        </div>
    )
}

export { StorePage}