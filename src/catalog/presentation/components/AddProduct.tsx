"use client";
import { FC } from "react";
import { Product } from "@/src/data/postgres/client";
import { useOrderStore } from "@/src/orders/presentation/store/store";

interface Props {
  product: Product;
}

export const AddProduct: FC<Props> = ({ product }) => {
  const addToOrder = useOrderStore((state) => state.addToOrder);

  return (
    <button
      type="button"
      onClick={() => addToOrder(product)}
      aria-label={`Agregar ${product.name}`}
      className="inline-flex items-center justify-center w-11 h-11 min-w-11 min-h-11 rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant shadow-sm hover:opacity-90 active:scale-95 transition-transform duration-state-change cursor-pointer">
      <span
        className="material-symbols-outlined text-[20px]"
        aria-hidden="true">
        add
      </span>
    </button>
  );
};
