import { Injectable, NotFoundException } from "@nestjs/common";
import type { Product } from "@shared/packages";
import { ProductsService } from "../products/products.service";

@Injectable()
export class WishlistService {
  private wishlist: Product[] = [];

  constructor(private readonly productsService: ProductsService) {}

  add(productId: number): Product {
    const product = this.productsService.findById(productId);
    if (!product) {
      throw new NotFoundException(`Product ${productId} not found`);
    }
    this.wishlist.push(product);
    return product;
  }

  remove(productId: number): void {
    const index = this.wishlist.findIndex((p) => p.id === productId);
    if (index === -1)
      throw new NotFoundException(`Product ${productId} not in wishlist`);
    this.wishlist.splice(index, 1);
  }
}
