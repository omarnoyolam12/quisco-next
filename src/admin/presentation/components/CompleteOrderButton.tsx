"use client";

import { useTransition } from "react";
import { completeOrderAction } from "../../application/complete-order.action";

interface Props {
  orderId: string;
}

export function CompleteOrderButton({ orderId }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleComplete = () => {
    startTransition(async () => {
      await completeOrderAction(orderId);
    });
  };

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={handleComplete}
      className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-state-change cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <span className="font-label text-label-lg">
        {isPending ? "Completando..." : "Marcar orden lista"}
      </span>
      <span
        className="material-symbols-outlined text-[20px]"
        aria-hidden="true"
      >
        arrow_forward
      </span>
    </button>
  );
}
