import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";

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

function mockFetch(storeName: string, products: typeof mockProducts) {
  globalThis.fetch = vi.fn().mockImplementation((url: string) => {
    if ((url as string).includes("store-name")) {
      return Promise.resolve({
        json: () => Promise.resolve({ name: storeName }),
      });
    }
    return Promise.resolve({ json: () => Promise.resolve(products) });
  }) as unknown as typeof fetch;
}

describe("App", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches and displays the store name in the app bar", async () => {
    mockFetch("The Tech Library", []);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("The Tech Library")).toBeInTheDocument();
    });

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "http://localhost:3000/api/store-name",
    );
  });

  it("renders products returned from the API", async () => {
    mockFetch("", mockProducts);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Wireless Headphones")).toBeInTheDocument();
      expect(screen.getByText("Clean Code")).toBeInTheDocument();
    });
  });
});
