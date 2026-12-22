
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Routes, Route } from "react-router"
import { CartProvider, useCart } from "../src/contexts/CartContext"
import { ItemShowPage } from "../src/components/ItemShowPage"


const testProduct = {
    id: 1,
    title: "Test Product",
    image: "test-image.jpg",
    price: 10,
    category: "electronics",
    description: "A test product description",
    rating: {
        rate: 4.5,
        count: 100,
    },
}


const CartContents = () => {
    const { cart } = useCart()

    return (
        <div>
            {cart.map((item) => (
                <div key={item.id}>
                    {item.title}: {item.quantity}
                </div>
            ))}
        </div>
    )
}


const renderItemShowPage = (initialCart = []) => {
    return render(
        <MemoryRouter initialEntries={["/item/1"]}>
            <CartProvider initialCart={initialCart}>
                <Routes>
                    <Route path="/item/:id" element={<ItemShowPage />} />
                </Routes>
                <CartContents />
            </CartProvider>
        </MemoryRouter>
    )
}

describe("ItemShowPage component", () => {
    beforeEach(() => {
        vi.stubGlobal("fetch", vi.fn())
        fetch.mockResolvedValue({
            json: () => Promise.resolve(testProduct),
        })
    })

    afterEach(() => {
        vi.unstubAllGlobals()
        vi.restoreAllMocks()
    })

    it("fetches the correct product using the URL id", async () => {
        renderItemShowPage()

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        expect(fetch).toHaveBeenCalledWith(
            "https://fakestoreapi.com/products/1"
        )
    })

    it("renders the product title", async () => {
        renderItemShowPage()

        expect(
            await screen.findByRole("heading", {
                name: "Test Product",
            })
        ).toBeInTheDocument()
    })

    it("renders the product category", async () => {
        renderItemShowPage()

        expect(await screen.findByText("electronics"))
            .toBeInTheDocument()
    })

    it("renders the product description", async () => {
        renderItemShowPage()

        expect(await screen.findByText("A test product description"))
            .toBeInTheDocument()
    })

    it("renders the product rating", async () => {
        renderItemShowPage()

        expect(await screen.findByText("4.5"))
            .toBeInTheDocument()
    })

    it("renders the product price", async () => {
        renderItemShowPage()

        expect(await screen.findByText("10", { exact: true }))
            .toBeInTheDocument()
    })

    it("renders the product image", async () => {
        const { container } = renderItemShowPage()

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        const image = container.querySelector("img")

        expect(image).toHaveAttribute("src", "test-image.jpg")
    })

    it("initially displays a quantity of 1", async () => {
        renderItemShowPage()

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        expect(screen.getByText("Quantity: 1"))
            .toBeInTheDocument()
    })

    it("allows the user to change the quantity", async () => {
        const user = userEvent.setup()
        renderItemShowPage()

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        const quantityInput = screen.getByRole("spinbutton")

        await user.clear(quantityInput)
        await user.type(quantityInput, "3")

        expect(quantityInput).toHaveValue(3)
        expect(screen.getByText("Quantity: 3"))
            .toBeInTheDocument()
    })

    it("adds a product to the cart", async () => {
        const user = userEvent.setup()
        renderItemShowPage()

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        await user.click(
            screen.getByRole("button", { name: "Add to Cart" })
        )

        expect(screen.getByText("Test Product: 1"))
            .toBeInTheDocument()
    })

    it("adds the selected quantity to the cart", async () => {
        const user = userEvent.setup()
        renderItemShowPage()

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        const quantityInput = screen.getByRole("spinbutton")

        await user.clear(quantityInput)
        await user.type(quantityInput, "3")

        await user.click(
            screen.getByRole("button", { name: "Add to Cart" })
        )

        expect(screen.getByText("Test Product: 3"))
            .toBeInTheDocument()
    })

    it("increases the quantity if the product is already in the cart", async () => {
        const user = userEvent.setup()

        const initialCart = [
            { ...testProduct, quantity: 2 },
        ]

        renderItemShowPage(initialCart)

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        await user.click(
            screen.getByRole("button", { name: "Add to Cart" })
        )

        expect(screen.getByText("Test Product: 3"))
            .toBeInTheDocument()
    })

    it("does not create a duplicate cart item", async () => {
        const user = userEvent.setup()

        const initialCart = [
            { ...testProduct, quantity: 2 },
        ]

        renderItemShowPage(initialCart)

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        await user.click(
            screen.getByRole("button", { name: "Add to Cart" })
        )

        expect(screen.getAllByText(/Test Product:/)).toHaveLength(1)
    })

    it("shows an alert when a product is added", async () => {
        const user = userEvent.setup()
        const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {})

        renderItemShowPage()

        await screen.findByRole("heading", {
            name: "Test Product",
        })

        await user.click(
            screen.getByRole("button", { name: "Add to Cart" })
        )

        expect(alertSpy).toHaveBeenCalledWith("Item(s) added to cart.")
    })
})
