"use client";

import { EmptyState } from "./EmptyState";
import { ProductDetails } from "./ProductDetails";
import { useOrderSummary } from "../hooks/useOrderSummary";
import { currencyFormatter } from "@/src/utils";

export const OrderSummary = () => {
  const { total, isPending, isEmpty, handleSubmit } = useOrderSummary();

  return (
    <aside
      id="detalles-pedido"
      aria-label="Detalles del pedido"
      className="w-full lg:w-96 shrink-0 bg-light-surface-container-lowest border-t lg:border-t-0 lg:border-l border-light-outline-variant p-6 flex flex-col justify-between gap-5 lg:h-screen lg:max-h-screen lg:sticky lg:top-0 lg:overflow-hidden">
      <div className="flex flex-col gap-5 lg:flex-1 lg:min-h-0">
        {/* Pickup Info Banner */}
        <div className="rounded-md bg-light-surface-container-low p-3.5 flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Recoger en mostrador
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              Kiosko El Sol
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
            <span
              className="material-symbols-outlined text-[15px]"
              aria-hidden="true">
              schedule
            </span>
            ~10 min
          </span>
        </div>

        {/* Sidebar Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-[20px] text-light-primary"
              aria-hidden="true">
              shopping_bag
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Tu pedido
            </h2>
          </div>
        </div>

        {/* Customer Name Input */}
        <form
          id="order-form"
          className="flex flex-col gap-1.5"
          onSubmit={handleSubmit}
          noValidate>
          <label
            htmlFor="customer-name-input"
            className="font-label text-label-md text-light-on-surface">
            ¿A nombre de quién?
          </label>
          <input
            id="customer-name-input"
            name="customer-name"
            type="text"
            placeholder="Ej. Sofía Ramírez"
            aria-label="Nombre del cliente"
            className="w-full min-h-11 rounded-md bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
          />
        </form>

        {/* Sidebar Items / Empty State */}
        {isEmpty ? <EmptyState /> : <ProductDetails />}
      </div>

      <div className="flex flex-col gap-4 pt-4">
        {/* Dashed Receipt Divider */}
        <div className="border-t border-dashed border-light-outline-variant pt-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="font-headline text-title-lg text-light-on-surface">
              Total
            </span>
            <span className="font-headline text-headline-md text-light-on-surface-variant tabular-nums">
              {currencyFormatter.format(total)}
            </span>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="flex flex-col gap-2.5">
          <button
            type="submit"
            form="order-form"
            disabled={isEmpty || isPending}
            className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-full bg-light-primary text-light-on-primary cursor-pointer hover:opacity-90 disabled:bg-light-surface-container-high disabled:text-light-on-surface-variant disabled:cursor-not-allowed disabled:opacity-100 transition-colors duration-state-change">
            <span className="font-label text-label-lg">
              {isPending ? "Confirmando pedido..." : "Confirmar pedido"}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
};
