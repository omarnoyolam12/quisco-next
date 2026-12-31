import { Order, OrderProducts, Product } from "@/src/data/postgres/client";

export type OrderWithProducts = Order & {
  orderProducts: (OrderProducts & { product: Product })[];
};
