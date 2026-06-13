import type { Product } from "./Product";
import type { CartItem } from "./CartItem";

export class Cart {
  items: CartItem[] = [];

  addItem(product: Product) {
    const existing = this.items.find((item) => item.product.id === product.id);

    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({
        product,
        quantity: 1,
      });
    }
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getFinalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
  }
}
