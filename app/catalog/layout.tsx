import { Header } from "@/src/catalog/presentation/components/Header";
import { Categories } from "@/src/catalog/presentation/components/Categories";
import { OrderSummary } from "@/src/orders/presentation/components/OrderSummary";
import { ToastNotification } from "@/src/shared/components/ToastNotification";

export default function OrderLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className="w-full min-h-screen bg-light-surface flex flex-col lg:flex-row relative pb-24 lg:pb-0">
        {/* Left Area: Top Bar + Catalog */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Shared Desktop Top Bar */}
          <Header />

          <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-6 flex flex-col gap-5">
            {/* Search & Category Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Horizontal Category Chips */}
              <Categories />
            </div>

            {/* Section Header */}
            <div className="flex items-center justify-between">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Nuestro menú
              </h1>
            </div>

            {/* Product Grid */}
            {children}
          </main>
        </div>

        {/* Right: Full-Height Flush-Right Order Details Sidebar */}
        <OrderSummary />
      </div>
      <ToastNotification />
    </>
  );
}
