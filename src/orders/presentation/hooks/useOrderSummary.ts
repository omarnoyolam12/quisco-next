"use client";

import { SubmitEvent, useTransition } from "react";
import { toast } from "react-toastify";
import { useOrderStore } from "../store/store";
import { CreateOrderSchema } from "../../schema";
import { createOrderAction } from "../../application/create-order.action";

export const useOrderSummary = () => {
  const order = useOrderStore((state) => state.order);
  const clearOrder = useOrderStore((state) => state.clearOrder);
  const [isPending, startTransition] = useTransition();

  const total = order.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0,
  );

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const rawName = String(formData.get("customer-name") ?? "");

    const payload = {
      name: rawName,
      orderProducts: order.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
    };

    const validation = CreateOrderSchema.safeParse(payload);
    if (!validation.success) {
      const messages = Array.from(
        new Set(validation.error.issues.map((issue) => issue.message)),
      );
      messages.forEach((message) => toast.error(message));
      return;
    }

    startTransition(async () => {
      const result = await createOrderAction(validation.data);

      if (!result.success) {
        if (result.errors?.length) {
          result.errors.forEach((error) => toast.error(error));
        } else {
          toast.error(result.message);
        }
        return;
      }

      toast.success(result.message);
      clearOrder();
      form.reset();
    });
  };

  return {
    total,
    isPending,
    isEmpty: order.length === 0,
    handleSubmit,
  };
};
