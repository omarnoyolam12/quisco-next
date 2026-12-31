import { create } from "zustand";
import { OrderItem } from "../../interfaces";
import { Product } from "@/src/data/postgres/client";

interface OrderState {
  order: OrderItem[];
  addToOrder: (product: Product) => void;
  increaseQuantity: (productId: Product["id"]) => void;
  decreaseQuantity: (productId: Product["id"]) => void;
  removeItem: (productId: Product["id"]) => void;
  clearOrder: () => void;
}

export const useOrderStore = create<OrderState>()((set) => ({
  order: [],
  addToOrder: (product: Product) => {
    set((state) => {
      const existingItem = state.order.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return {
          order: state.order.map((item) =>
            item.product.id === product.id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                  subTotal: (item.quantity + 1) * product.price,
                }
              : item,
          ),
        };
      }

      return {
        order: [
          ...state.order,
          {
            product,
            quantity: 1,
            subTotal: product.price,
          },
        ],
      };
    });
  },
  increaseQuantity: (productId: Product["id"]) => {
    set((state) => ({
      order: state.order.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
              subTotal: (item.quantity + 1) * item.product.price,
            }
          : item,
      ),
    }));
  },
  decreaseQuantity: (productId: Product["id"]) => {
    set((state) => ({
      order: state.order.flatMap((item) => {
        if (item.product.id !== productId) return item;

        const nextQuantity = item.quantity - 1;
        if (nextQuantity <= 0) return [];

        return {
          ...item,
          quantity: nextQuantity,
          subTotal: nextQuantity * item.product.price,
        };
      }),
    }));
  },
  removeItem: (productId: Product["id"]) => {
    set((state) => ({
      order: state.order.filter((item) => item.product.id !== productId),
    }));
  },
  clearOrder: () => {
    set({ order: [] });
  },
}));
