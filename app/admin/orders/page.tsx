import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderList } from "@/src/admin/presentation/components/OrderList";
import { OrderListSkeleton } from "@/src/admin/presentation/components/OrderListSkeleton";

export const metadata: Metadata = {
  title: "Admin — Órdenes | Kiosko El Sol",
  description:
    "Administra los pedidos en cola y actualiza su estado hasta la entrega en mostrador.",
};

export default function OrdersPage() {
  return (
    <Suspense fallback={<OrderListSkeleton />}>
      <OrderList />
    </Suspense>
  );
}
