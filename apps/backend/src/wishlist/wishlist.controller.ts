import { Body, Controller, Delete, Param, Post } from "@nestjs/common";
import { WishlistService } from "./wishlist.service";

@Controller("wishlist")
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Post()
  add(@Body() body: { productId: number }) {
    return this.wishlistService.add(body.productId);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    this.wishlistService.remove(Number(id));
  }
}
