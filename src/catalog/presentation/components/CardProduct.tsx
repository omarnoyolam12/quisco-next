import { FC } from "react";
import Image from "next/image";
import { Product } from "@/src/data/postgres/client";
import { AddProduct } from "./AddProduct";

interface Props {
  product: Product;
}

export const CardProduct: FC<Props> = ({ product }) => {
  return (
    <article
      key={product.id}
      className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-3 flex flex-col justify-between gap-3">
      <div className="flex flex-col gap-2.5 group">
        <div className="aspect-square w-full rounded-md bg-light-surface-container-low overflow-hidden">
          <Image
            src={`/images/products/${product.image}.jpg`}
            width={500}
            height={500}
            loading="eager"
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
          />
        </div>
        <header className="flex flex-col gap-1">
          <h2 className="font-title text-title-md text-light-on-surface leading-snug">
            {product.name}
          </h2>
        </header>
      </div>
      <footer className="flex items-center justify-between gap-2 pt-1">
        <span className="font-title text-title-md text-light-on-surface tabular-nums">
          ${product.price.toFixed(2)}
        </span>
        <AddProduct product={product} />
      </footer>
    </article>
  );
};
