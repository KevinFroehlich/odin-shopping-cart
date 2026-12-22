import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { CartProvider } from "../src/contexts/CartContext"
import { StorePage } from "../src/components/StorePage"

const mockProducts = [
    {
        id: 1,
        title: "Test Product 1",
        category: "electronics",
        price: 20,
        image: "test-image-1.jpg"
    },
    {
        id: 2,
        title: "Test Product 2",
        category: "jewelery",
        price: 30,
        image: "test-image-2.jpg"
    }
]

describe("StorePage component", () => {
    beforeEach(() => {
        vi.stubGlobal("fetch", vi.fn())
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    const renderStorePage = () => {
        render(
            <MemoryRouter>
                <CartProvider>
                    <StorePage />
                </CartProvider>
            </MemoryRouter>
        )
    }

    it("renders the page heading", () => {
        fetch.mockResolvedValue({
            json: () => Promise.resolve(mockProducts)
        })

        renderStorePage()

        expect(screen.getByRole("heading", {
            name: "Not a Rainforest Store"
        })).toBeInTheDocument()
    })

    it("fetches products from the API", () => {
        fetch.mockResolvedValue({
            json: () => Promise.resolve(mockProducts)
        })

        renderStorePage()

        expect(fetch).toHaveBeenCalledWith(
            "https://fakestoreapi.com/products/"
        )
    })

    it("displays fetched products", async () => {
        fetch.mockResolvedValue({
            json: () => Promise.resolve(mockProducts)
        })

        renderStorePage()

        expect(await screen.findByText("Test Product 1")).toBeInTheDocument()
        expect(screen.getByText("Test Product 2")).toBeInTheDocument()
    })
})