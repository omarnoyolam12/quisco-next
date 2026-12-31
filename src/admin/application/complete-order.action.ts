"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/src/data/prisma";

export type CompleteOrderResult = {
  success: boolean;
  message: string;
};

export const completeOrderAction = async (
  orderId: string,
): Promise<CompleteOrderResult> => {
  if (!orderId) {
    return {
      success: false,
      message: "ID de orden inválido",
    };
  }

  try {
    await prisma.order.update({
      where: {
        id: orderId,
      },
      data: {
        status: true,
        orderReadyAt: new Date(Date.now()),
      },
    });

    revalidatePath("/admin/orders");

    return {
      success: true,
      message: "Orden marcada como completada",
    };
  } catch (error) {
    console.error("Error completing order:", error);
    return {
      success: false,
      message: "No se pudo completar la orden. Intenta de nuevo.",
    };
  }
};
