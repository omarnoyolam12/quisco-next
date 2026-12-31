"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  {
    href: "/admin/orders",
    label: "Órdenes",
    icon: "receipt_long",
  },
  {
    href: "/admin/products",
    label: "Productos",
    icon: "inventory_2",
  },
] as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 shrink-0 bg-light-surface-container-lowest border-b lg:border-b-0 lg:border-r border-light-outline-variant p-5 flex flex-col justify-between gap-6 lg:min-h-screen">
      <div className="flex flex-col gap-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 min-h-11">
          <div className="w-10 h-10 rounded-full bg-light-primary flex items-center justify-center text-light-on-primary shadow-sm shrink-0">
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true">
              wb_sunny
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface leading-tight">
              Kiosko El Sol
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant leading-tight">
              Panel de administrador
            </span>
          </div>
        </Link>

        {/* Navigation: 2 Options (Órdenes, Productos) */}
        <nav
          aria-label="Navegación de administrador"
          className="flex lg:flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "flex items-center gap-3 min-h-11 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change"
                    : "flex items-center gap-3 min-h-11 px-4 py-2.5 rounded-full bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
                }>
                <span
                  className={
                    isActive
                      ? "material-symbols-outlined text-[20px]"
                      : "material-symbols-outlined text-[20px] text-light-on-surface-variant"
                  }
                  style={
                    isActive ? { fontVariationSettings: "'FILL' 1" } : undefined
                  }
                  aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-label text-label-lg">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Link to Kiosk */}
      <div className="hidden lg:flex flex-col pt-4 border-t border-light-outline-variant">
        <Link
          href="/"
          className="flex items-center gap-2.5 min-h-11 px-3 py-2 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition-colors duration-state-change">
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true">
            storefront
          </span>
          <span className="font-label text-label-md">Ver tienda</span>
        </Link>
      </div>
    </aside>
  );
}
