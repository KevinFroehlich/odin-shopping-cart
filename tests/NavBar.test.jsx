import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NavBar } from "../src/components/NavBar";
import { CartProvider } from "../src/contexts/CartContext";
import { MemoryRouter } from "react-router";


describe("NavBar component", () => {
    it("renders all three links", () => {
        render(<MemoryRouter>
            <CartProvider>
                <NavBar />
            </CartProvider>
        </MemoryRouter>)

        expect(screen.getByRole("link", { name: "Home Page" })).toBeInTheDocument()
        expect(screen.getByRole("link", { name: "Store Page" })).toBeInTheDocument()
        expect(screen.getByRole("link", { name: "Cart(0)" })).toBeInTheDocument()
    })

    it("has the correct link destinations", () => {
        render(<MemoryRouter>
            <CartProvider>
                <NavBar />
            </CartProvider>
        </MemoryRouter>)

        expect(screen.getByRole("link", { name: "Home Page" })).toHaveAttribute("href", "/")
        expect(screen.getByRole("link", { name: "Store Page" })).toHaveAttribute("href", "/store")
        expect(screen.getByRole("link", { name: "Cart(0)" })).toHaveAttribute("href", "/cart")
    })

    it("displays Cart(0) when the cart is empty", () => {
        render(<MemoryRouter>
            <CartProvider>
                <NavBar />
            </CartProvider>
        </MemoryRouter>)

        expect(screen.getByRole("link", { name: "Cart(0)" })).toBeInTheDocument()
    })

    it("displays the total quantity of items in the cart", () => {
        const initialCart = [
             { id: 1, quantity: 2 },
        { id: 2, quantity: 3 }
        ]
     render(<MemoryRouter>
            <CartProvider initialCart={ initialCart }>
                <NavBar  />
            </CartProvider>
        </MemoryRouter>)

        expect(screen.getByRole("link", { name: "Cart(5)" })).toBeInTheDocument()
    })
})