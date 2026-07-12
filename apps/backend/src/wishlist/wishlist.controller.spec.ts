import { Test, TestingModule } from "@nestjs/testing";
import { NotFoundException } from "@nestjs/common";
import { WishlistController } from "./wishlist.controller";
import { WishlistService } from "./wishlist.service";
import { ProductsService } from "../products/products.service";
import { describe, it, expect, beforeEach } from "vitest";

describe("WishlistController", () => {
  let controller: WishlistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WishlistController],
      providers: [WishlistService, ProductsService],
    }).compile();

    controller = module.get<WishlistController>(WishlistController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  describe("add", () => {
    it("should return the added product", () => {
      const result = controller.add({ productId: 1 });
      expect(result).toMatchObject({ id: 1, name: "Wireless Headphones" });
    });

    it("should throw NotFoundException for an unknown product", () => {
      expect(() => controller.add({ productId: 999 })).toThrow(
        NotFoundException,
      );
    });
  });

  describe("remove", () => {
    it("should remove a product that is in the wishlist", () => {
      controller.add({ productId: 1 });
      expect(() => controller.remove("1")).not.toThrow();
    });

    it("should throw NotFoundException when product is not in wishlist", () => {
      expect(() => controller.remove("1")).toThrow(NotFoundException);
    });
  });
});
