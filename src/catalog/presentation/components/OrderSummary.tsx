export const OrderSummary = () => {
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
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="customer-name-input"
            className="font-label text-label-md text-light-on-surface">
            ¿A nombre de quién?
          </label>
          <input
            id="customer-name-input"
            type="text"
            placeholder="Ej. Sofía Ramírez"
            aria-label="Nombre del cliente"
            className="w-full min-h-11 rounded-md bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
          />
        </div>

        {/* Sidebar Empty State */}
        <div className="flex flex-col gap-3 divide-y divide-light-outline-variant lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:pr-1">
          <div className="flex flex-col items-center text-center gap-3 py-8 px-2">
            <div className="w-28 h-28 rounded-lg bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
              <img
                src="/images/empty_bag.jpg"
                alt="Pedido vacío"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-light-on-surface">
                Tu pedido está vacío
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Aún no has elegido nada. Toca + en cualquier producto del menú
                para comenzar.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 pt-4">
        {/* Dashed Receipt Divider */}
        <div className="border-t border-dashed border-light-outline-variant pt-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Subtotal
            </span>
            <span className="font-body text-body-md text-light-on-surface tabular-nums">
              $0.00
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Impuestos (IVA 16%)
            </span>
            <span className="font-body text-body-md text-light-on-surface tabular-nums">
              $0.00
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="font-headline text-title-lg text-light-on-surface">
              Total
            </span>
            <span className="font-headline text-headline-md text-light-on-surface-variant tabular-nums">
              $0.00
            </span>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            disabled
            className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-full bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed transition-colors duration-state-change">
            <span className="font-label text-label-lg">Confirmar pedido</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
