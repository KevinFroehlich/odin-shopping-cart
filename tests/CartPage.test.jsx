import { describe, it, expect } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router"
import { CartProvider } from "../src/contexts/CartContext"
import { CartPage } from "../src/components/CartPage"

const testCart = [
    {
        id: 1,
        title: "Test Product 1",
        image: "test-image-1.jpg",
        price: 10,
        quantity: 2,
    },
    {
        id: 2,
        title: "Test Product 2",
        image: "test-image-2.jpg",
        price: 20,
        quantity: 1,
    },
]

const renderCartPage = (initialCart = []) => {
    return render(
        <MemoryRouter>
            <CartProvider initialCart={initialCart}>
                <CartPage />
            </CartProvider>
        </MemoryRouter>
    )
}

const getCartItem = (title) => {
    const titleElement = screen.getByText(title)
    return titleElement.closest("div").parentElement.parentElement
}

describe("CartPage component", () => {
    it("renders the cart heading", () => {
        renderCartPage()

        expect(
            screen.getByRole("heading", {
                name: "Items currently in your cart:",
            })
        ).toBeInTheDocument()
    })

    it("renders the navbar", () => {
        renderCartPage()

        expect(screen.getByRole("link", { name: "Home Page" })).toBeInTheDocument()
        expect(screen.getByRole("link", { name: "Store Page" })).toBeInTheDocument()
        expect(screen.getByRole("link", { name: /Cart/ })).toBeInTheDocument()
    })

    it("renders all cart items", () => {
        renderCartPage(testCart)

        expect(screen.getByText("Test Product 1")).toBeInTheDocument()
        expect(screen.getByText("Test Product 2")).toBeInTheDocument()
    })

    it("renders the correct quantities", () => {
        renderCartPage(testCart)

        expect(screen.getByText("Quantity: 2")).toBeInTheDocument()
        expect(screen.getByText("Quantity: 1")).toBeInTheDocument()
    })

    it("renders the correct prices", () => {
        renderCartPage(testCart)

        expect(screen.getByText("10")).toBeInTheDocument()
        expect(screen.getByText("20")).toBeInTheDocument()
    })

    it("renders an empty cart without errors", () => {
        renderCartPage()

        expect(screen.getByRole("heading", {
            name: "Items currently in your cart:",
        })).toBeInTheDocument()

        expect(screen.queryByText("Test Product 1")).not.toBeInTheDocument()
    })

    it("increases an item's quantity when the plus button is clicked", async () => {
        const user = userEvent.setup()
        renderCartPage(testCart)

        const product = getCartItem("Test Product 1")

        await user.click(within(product).getByRole("button", { name: "+" }))

        expect(within(product).getByText("Quantity: 3")).toBeInTheDocument()
    })

    it("only increases the selected item's quantity", async () => {
        const user = userEvent.setup()
        renderCartPage(testCart)

        const product1 = getCartItem("Test Product 1")
        const product2 = getCartItem("Test Product 2")

        await user.click(within(product1).getByRole("button", { name: "+" }))

        expect(within(product1).getByText("Quantity: 3")).toBeInTheDocument()
        expect(within(product2).getByText("Quantity: 1")).toBeInTheDocument()
    })

    it("decreases an item's quantity when the minus button is clicked", async () => {
        const user = userEvent.setup()
        renderCartPage(testCart)

        const product = getCartItem("Test Product 1")

        await user.click(within(product).getByRole("button", { name: "-" }))

        expect(within(product).getByText("Quantity: 1")).toBeInTheDocument()
    })

    it("removes an item when its quantity reaches zero", async () => {
        const user = userEvent.setup()
        renderCartPage(testCart)

        const product = getCartItem("Test Product 2")

        await user.click(within(product).getByRole("button", { name: "-" }))

        expect(screen.queryByText("Test Product 2")).not.toBeInTheDocument()
        expect(screen.getByText("Test Product 1")).toBeInTheDocument()
    })

    it("removes an item when the Remove button is clicked", async () => {
        const user = userEvent.setup()
        renderCartPage(testCart)

        const product = getCartItem("Test Product 1")

        await user.click(within(product).getByRole("button", { name: "Remove" }))

        expect(screen.queryByText("Test Product 1")).not.toBeInTheDocument()
        expect(screen.getByText("Test Product 2")).toBeInTheDocument()
    })

    it("renders links to the correct product pages", () => {
        renderCartPage(testCart)

        expect(screen.getByRole("link", { name: /Test Product 1/ }))
            .toHaveAttribute("href", "/item/1")

        expect(screen.getByRole("link", { name: /Test Product 2/ }))
            .toHaveAttribute("href", "/item/2")
    })
})