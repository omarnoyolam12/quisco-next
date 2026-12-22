import { FC } from "react";
import Image from "next/image";
import { Product } from "@/src/data/postgres/client";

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
        <button
          type="button"
          aria-label={`Agregar ${product.name}`}
          className="inline-flex items-center justify-center w-11 h-11 min-w-11 min-h-11 rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant shadow-sm hover:opacity-90 active:scale-95 transition-transform duration-state-change">
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true">
            add
          </span>
        </button>
      </footer>
    </article>
  );
};
