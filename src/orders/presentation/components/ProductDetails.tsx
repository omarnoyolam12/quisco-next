import Image from "next/image";
import { useOrderStore } from "../store/store";

export const ProductDetails = () => {
  const order = useOrderStore((state) => state.order);
  const increaseQuantity = useOrderStore((state) => state.increaseQuantity);
  const decreaseQuantity = useOrderStore((state) => state.decreaseQuantity);

  return (
    <div className="flex flex-col divide-y divide-light-outline-variant lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:pr-1">
      {order.map((item) => (
        <div
          key={item.product.id}
          className="flex items-center gap-3 py-3 first:pt-1 last:pb-1">
          <div className="w-12 h-12 rounded-md bg-light-surface-container-low overflow-hidden shrink-0">
            <Image
              src={`/images/products/${item.product.image}.jpg`}
              width={48}
              height={48}
              alt={item.product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <span className="font-title text-body-md font-semibold text-light-on-surface truncate">
              {item.product.name}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant truncate tabular-nums">
              ${item.product.price.toFixed(2)} c/u
            </span>
            <span className="font-label text-label-md text-light-on-surface tabular-nums">
              ${item.subTotal.toFixed(2)}
            </span>
          </div>

          <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant shrink-0">
            <button
              type="button"
              onClick={() => decreaseQuantity(item.product.id)}
              aria-label={`Disminuir ${item.product.name}`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface shadow-sm hover:opacity-90 active:scale-95 transition-transform duration-state-change cursor-pointer">
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true">
                remove
              </span>
            </button>
            <span className="w-5 text-center font-label text-label-sm text-light-on-surface tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => increaseQuantity(item.product.id)}
              aria-label={`Aumentar ${item.product.name}`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container shadow-sm hover:opacity-90 active:scale-95 transition-transform duration-state-change cursor-pointer">
              <span
                className="material-symbols-outlined text-[16px]"
                aria-hidden="true">
                add
              </span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
