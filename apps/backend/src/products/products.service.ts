import { Injectable } from "@nestjs/common";
import type { Product } from "@shared/packages";
import productsData from "../data/products.json";

const allProducts = productsData as Product[];

@Injectable()
export class ProductsService {
  getAllProducts(): Product[] {
    return allProducts;
  }

  findById(id: number): Product | undefined {
    return allProducts.find((p) => p.id === id);
  }
}
