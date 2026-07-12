import { Test, TestingModule } from "@nestjs/testing";
import { NotFoundException } from "@nestjs/common";
import { WishlistService } from "./wishlist.service";
import { ProductsService } from "../products/products.service";
import { describe, it, expect, beforeEach } from "vitest";

describe("WishlistService", () => {
  let service: WishlistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WishlistService, ProductsService],
    }).compile();

    service = module.get<WishlistService>(WishlistService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("add", () => {
    it("should return the added product", () => {
      const result = service.add(1);
      expect(result).toMatchObject({ id: 1, name: "Wireless Headphones" });
    });

    it("should throw NotFoundException for an unknown product id", () => {
      expect(() => service.add(999)).toThrow(NotFoundException);
    });
  });

  describe("remove", () => {
    it("should remove a product that is in the wishlist", () => {
      service.add(1);
      expect(() => service.remove(1)).not.toThrow();
    });

    it("should throw NotFoundException when the product is not in the wishlist", () => {
      expect(() => service.remove(1)).toThrow(NotFoundException);
    });
  });
});
