import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HomePage } from "../src/components/HomePage";
import { CartProvider } from "../src/contexts/CartContext";
import { MemoryRouter } from "react-router";

describe("Homepage component", () => {
  it("renders correct heading", () => {
    render(
    <MemoryRouter>
        <CartProvider>
            <HomePage />
        </CartProvider>
    </MemoryRouter>);
    expect(screen.getByRole("heading").textContent).toMatch(/This Is The Best Store to Ever Grace The Internet/i);
  });
   it("renders correct image", () => {
    render(
    <MemoryRouter>
        <CartProvider>
            <HomePage />
        </CartProvider>
    </MemoryRouter>);
    expect(screen.getByRole("img").src).toMatch("https://www.shutterstock.com/image-illustration/3d-illustration-gavel-placed-above-260nw-74687836.jpg");
  });
    it("renders correct text", () => {
    render(
    <MemoryRouter>
        <CartProvider>
            <HomePage />
        </CartProvider>
    </MemoryRouter>);
    expect(screen.getByText("Buy here and you won't regret it. Your neighbors will envy you for your great purchases.")).toBeInTheDocument()
  });
   it("renders the nav bar", () => {
    render(
    <MemoryRouter>
        <CartProvider>
            <HomePage />
        </CartProvider>
    </MemoryRouter>);
    expect(screen.getByRole("navigation")).toBeInTheDocument()
  });
  
});