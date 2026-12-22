
import { Link } from "react-router";
import { useCart } from "../contexts/CartContext";



const NavBar = () => {
    const { cart } = useCart()
   return ( 
    <nav>
        <Link to="/">Home Page</Link>
        <Link to="/store" >Store Page</Link>
        <Link to="/cart" >Cart({ cart.reduce((acc, item) => { return acc + Number(item.quantity)}, 0) })</Link>
    </nav>
    )
}

export { NavBar }