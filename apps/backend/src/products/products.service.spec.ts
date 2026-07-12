import { Test, TestingModule } from "@nestjs/testing";
import { ProductsService } from "./products.service";
import { describe, it, expect, beforeEach } from "vitest";

describe("ProductsService", () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("getAllProducts", () => {
    it("should return all 10 products", () => {
      expect(service.getAllProducts()).toHaveLength(10);
    });
  });

  describe("findById", () => {
    it("should return the matching product", () => {
      expect(service.findById(1)).toMatchObject({
        id: 1,
        name: "Wireless Headphones",
      });
    });

    it("should return undefined for an unknown id", () => {
      expect(service.findById(999)).toBeUndefined();
    });
  });
});
