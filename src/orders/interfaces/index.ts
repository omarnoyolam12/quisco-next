import { Product } from "@/src/data/postgres/client";

export type OrderItem = {
  product: Product;
  quantity: number;
  subTotal: number;
};
