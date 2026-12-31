import { FC } from "react";
import { OrderWithProducts } from "../../interfaces/order-with-products.interface";
import { currencyFormatter, dateFormatter, getShortId } from "@/src/utils";
import { CompleteOrderButton } from "./CompleteOrderButton";

interface Props {
  order: OrderWithProducts;
}

export const OrderCard: FC<Props> = ({ order }) => {
  const shortId = getShortId(order.id);
  const formattedDate = dateFormatter.format(new Date(order.date));

  return (
    <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-5 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-3.5">
        <header className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-headline text-headline-md text-light-on-surface">
                {order.name}
              </span>
              <span
                className={`px-3 py-1 rounded-full font-label text-label-sm ${
                  order.status
                    ? "bg-success-container text-on-success-container"
                    : "bg-light-primary-container text-light-on-primary-container"
                }`}>
                {order.status ? "Entregada" : "Pendiente"}
              </span>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              #{shortId} · {formattedDate}
            </span>
          </div>
          <span className="font-headline text-title-lg text-light-primary tabular-nums shrink-0">
            {currencyFormatter.format(order.total)}
          </span>
        </header>

        <ul className="flex flex-col gap-1.5 border-t border-light-outline-variant pt-3">
          {order.orderProducts.map((item) => (
            <li
              key={item.id}
              className="font-body text-body-md text-light-on-surface flex items-center gap-2">
              <span
                className="material-symbols-outlined text-base text-light-primary shrink-0"
                aria-hidden="true">
                fiber_manual_record
              </span>
              <span>
                {item.quantity}× {item.product.name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="pt-1">
        <CompleteOrderButton orderId={order.id} />
      </footer>
    </article>
  );
};
