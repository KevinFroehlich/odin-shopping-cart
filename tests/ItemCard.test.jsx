import { describe, it, expect, vi, afterEach } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router"
import { CartProvider, useCart } from "../src/contexts/CartContext"
import { ItemCard } from "../src/components/ItemCard"

// Component to inspect the cart contents
const CartContents = () => {
    const { cart } = useCart()

    return (
        <div>
            {cart.map((item) => (
                <p key={item.id}>
                    {item.title}: {item.quantity}
                </p>
            ))}
        </div>
    )
}

const mockItem = {
    id: 1,
    title: "Test Product",
    category: "electronics",
    price: 20,
    image: "test-image.jpg",
}

const renderItemCard = (initialCart = []) => {
    return render(
        <MemoryRouter>
            <CartProvider initialCart={initialCart}>
                <ItemCard item={mockItem} />
                <CartContents />
            </CartProvider>
        </MemoryRouter>
    )
}

describe("ItemCard component", () => {
    afterEach(() => {
        vi.restoreAllMocks()
    })

    it("renders the product title", () => {
        renderItemCard()

        expect(screen.getByRole("heading", { name: "Test Product" })).toBeInTheDocument()
    })

    it("renders the product category", () => {
        renderItemCard()

        expect(screen.getByText("Category: electronics")).toBeInTheDocument()
    })

    it("renders the product price", () => {
        renderItemCard()

        expect(screen.getByText("Price: 20€")).toBeInTheDocument()
    })

    it("renders the product image with the correct source", () => {
        const { container } = renderItemCard()
        const image = container.querySelector("img")

        expect(image).toHaveAttribute("src", "test-image.jpg")
    })

    it("links to the correct product detail page", () => {
        renderItemCard()

        expect(screen.getByRole("link", { name: /Test Product/ }))
            .toHaveAttribute("href", "/item/1")
    })

    it("starts with a quantity of 1", () => {
        renderItemCard()

        expect(screen.getByRole("spinbutton")).toHaveValue(1)
    })

    it("updates the quantity when the user changes the input", async () => {
        const user = userEvent.setup()
        renderItemCard()

        const quantityInput = screen.getByRole("spinbutton")
        await user.clear(quantityInput)
        await user.type(quantityInput, "3")

        expect(quantityInput).toHaveValue(3)
    })

    it("adds the product to an empty cart", async () => {
        const user = userEvent.setup()
        vi.spyOn(window, "alert").mockImplementation(() => {})
        renderItemCard()

        await user.click(screen.getByRole("button", { name: "Add to Cart" }))

        expect(screen.getByText("Test Product: 1")).toBeInTheDocument()
    })

    it("adds the selected quantity of the product to the cart", async () => {
        const user = userEvent.setup()
        vi.spyOn(window, "alert").mockImplementation(() => {})
        renderItemCard()

        const quantityInput = screen.getByRole("spinbutton")
        await user.clear(quantityInput)
        await user.type(quantityInput, "3")
        await user.click(screen.getByRole("button", { name: "Add to Cart" }))

        expect(screen.getByText("Test Product: 3")).toBeInTheDocument()
    })

    it("increases the quantity when the product is already in the cart", async () => {
        const user = userEvent.setup()
        vi.spyOn(window, "alert").mockImplementation(() => {})
        renderItemCard([{ ...mockItem, quantity: 2 }])

        await user.click(screen.getByRole("button", { name: "Add to Cart" }))

        expect(screen.getByText("Test Product: 3")).toBeInTheDocument()
    })

    it("does not remove other products when adding a new product", async () => {
        const user = userEvent.setup()
        vi.spyOn(window, "alert").mockImplementation(() => {})
        const otherItem = { id: 2, title: "Other Product", quantity: 4 }
        renderItemCard([otherItem])

        await user.click(screen.getByRole("button", { name: "Add to Cart" }))

        expect(screen.getByText("Other Product: 4")).toBeInTheDocument()
        expect(screen.getByText("Test Product: 1")).toBeInTheDocument()
    })

    it("resets the quantity input to 1 after adding the product", async () => {
        const user = userEvent.setup()
        vi.spyOn(window, "alert").mockImplementation(() => {})
        renderItemCard()

        const quantityInput = screen.getByRole("spinbutton")
        await user.clear(quantityInput)
        await user.type(quantityInput, "3")
        await user.click(screen.getByRole("button", { name: "Add to Cart" }))

        expect(quantityInput).toHaveValue(1)
    })

    it("shows a confirmation alert after adding the product", async () => {
        const user = userEvent.setup()
        const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {})
        renderItemCard()

        await user.click(screen.getByRole("button", { name: "Add to Cart" }))

        expect(alertSpy).toHaveBeenCalledWith("Item(s) added to cart.")
    })
})