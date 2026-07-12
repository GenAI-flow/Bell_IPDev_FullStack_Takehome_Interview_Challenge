import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ProductList } from "./ProductList";

const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    type: "Electronics",
    price: 79.99,
    image: "",
  },
  { id: 2, name: "Clean Code", type: "Books", price: 34.99, image: "" },
];

beforeEach(() => {
  globalThis.fetch = vi.fn().mockResolvedValue({
    json: () => Promise.resolve({}),
  }) as unknown as typeof fetch;
});

describe("ProductList", () => {
  it("renders all products", () => {
    render(<ProductList products={mockProducts} />);
    expect(screen.getByText("Wireless Headphones")).toBeInTheDocument();
    expect(screen.getByText("Clean Code")).toBeInTheDocument();
  });

  it("filters products by type when a chip is clicked", () => {
    render(<ProductList products={mockProducts} />);
    fireEvent.click(screen.getByRole("button", { name: "Electronics" }));
    expect(screen.getByText("Wireless Headphones")).toBeInTheDocument();
    expect(screen.queryByText("Clean Code")).not.toBeInTheDocument();
  });

  it("restores all products when the All chip is clicked", () => {
    render(<ProductList products={mockProducts} />);
    fireEvent.click(screen.getByRole("button", { name: "Electronics" }));
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Wireless Headphones")).toBeInTheDocument();
    expect(screen.getByText("Clean Code")).toBeInTheDocument();
  });

  it("filters products by search term", () => {
    render(<ProductList products={mockProducts} />);
    fireEvent.change(screen.getByPlaceholderText("Search products…"), {
      target: { value: "clean" },
    });
    expect(screen.queryByText("Wireless Headphones")).not.toBeInTheDocument();
    expect(screen.getByText("Clean Code")).toBeInTheDocument();
  });

  it("shows all products when search is cleared", () => {
    render(<ProductList products={mockProducts} />);
    const input = screen.getByPlaceholderText("Search products…");
    fireEvent.change(input, { target: { value: "clean" } });
    fireEvent.change(input, { target: { value: "" } });
    expect(screen.getByText("Wireless Headphones")).toBeInTheDocument();
    expect(screen.getByText("Clean Code")).toBeInTheDocument();
  });

  it("calls the wishlist API when a heart button is clicked", async () => {
    render(<ProductList products={mockProducts} />);
    const heartButtons = screen
      .getAllByRole("button")
      .filter((btn) => btn.querySelector("svg"));
    fireEvent.click(heartButtons[0]);
    await waitFor(() => {
      expect(globalThis.fetch).toHaveBeenCalledWith(
        "http://localhost:3000/api/wishlist",
        expect.objectContaining({ method: "POST" }),
      );
    });
  });
});
