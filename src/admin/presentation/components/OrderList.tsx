import { getPendingOrders } from "@/src/admin/application/get-pending-orders.action";
import { OrderCard } from "./OrderCard";

export async function OrderList() {
  const orders = await getPendingOrders();

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Órdenes por entregar
            </h1>
            <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
              {orders.length === 1 ? "1 activa" : `${orders.length} activas`}
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Administra los pedidos en cola y actualiza su estado hasta la
            entrega en mostrador.
          </p>
        </div>
      </div>

      <section
        aria-label="Lista de órdenes pendientes"
        className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"
      >
        {orders.length === 0 ? (
          <div className="col-span-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-10 text-center flex flex-col items-center gap-2">
            <span
              className="material-symbols-outlined text-[36px] text-success"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              task_alt
            </span>
            <h2 className="font-title text-title-lg text-light-on-surface">
              No hay órdenes en esta vista
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Todas las órdenes pendientes han sido entregadas.
            </p>
          </div>
        ) : (
          orders.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </section>
    </>
  );
}
