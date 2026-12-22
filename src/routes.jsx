import { HomePage } from "./components/HomePage";
import { StorePage } from "./components/StorePage";
import { CartPage } from "./components/CartPage";
import { ItemShowPage } from "./components/ItemShowPage";

const routes = [
    { 
        path: "/",
        element: <HomePage/>
    },
    {
        path:"/store",
        element: <StorePage/>
    },
    {
        path:"/cart",
        element: <CartPage/>
    },
    {
        path:"/item/:id",
        element: <ItemShowPage/>
    }
]

export { routes }