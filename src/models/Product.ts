import type { Category } from "./Category";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: Category;
}
