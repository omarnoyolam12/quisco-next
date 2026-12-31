import { FC } from "react";
import Link from "next/link";

interface Props {
  totalCount?: number;
}

export const Header: FC<Props> = ({ totalCount = 0 }) => {
  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-5xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 min-h-11 shrink-0">
          <div className="w-10 h-10 rounded-full bg-light-primary flex items-center justify-center text-light-on-primary shadow-sm shrink-0">
            <span
              className="material-symbols-outlined text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true">
              wb_sunny
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-tight">
              Kiosko El Sol
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant leading-tight">
              Snacks y bebidas al momento
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4 lg:hidden">
          <Link
            href="#detalles-pedido"
            aria-label="Ver tu pedido"
            className="relative inline-flex items-center justify-center gap-2.5 min-h-11 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface shadow-sm hover:bg-light-surface-container-low transition-colors duration-state-change">
            <span
              className="material-symbols-outlined text-[22px]"
              aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-md hidden sm:inline">
              Tu pedido
            </span>
            <span className="min-w-6 h-5 px-1.5 rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-sm flex items-center justify-center tabular-nums">
              {totalCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};
