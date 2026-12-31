"use server";

import { prisma } from "@/src/data/prisma";
import { CreateOrderInput, CreateOrderSchema } from "../schema";

export type CreateOrderResult = {
  success: boolean;
  message: string;
  orderId?: string;
  errors?: string[];
};

export const createOrderAction = async (
  input: CreateOrderInput,
): Promise<CreateOrderResult> => {
  const parsed = CreateOrderSchema.safeParse(input);

  if (!parsed.success) {
    const errors = Array.from(
      new Set(parsed.error.issues.map((issue) => issue.message)),
    );
    return {
      success: false,
      message: errors[0] ?? "Revisa los datos de la orden",
      errors,
    };
  }

  const { name, orderProducts } = parsed.data;

  const quantityByProductId = new Map<string, number>();
  for (const item of orderProducts) {
    const current = quantityByProductId.get(item.productId) ?? 0;
    quantityByProductId.set(item.productId, current + item.quantity);
  }

  const productIds = Array.from(quantityByProductId.keys());

  try {
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, price: true },
    });

    if (products.length !== productIds.length) {
      return {
        success: false,
        message: "Uno o más productos de la orden no existen",
      };
    }

    const priceById = new Map(products.map((p) => [p.id, p.price]));
    const normalizedItems = Array.from(quantityByProductId.entries()).map(
      ([productId, quantity]) => ({ productId, quantity }),
    );

    const total = normalizedItems.reduce(
      (sum, item) => sum + (priceById.get(item.productId) ?? 0) * item.quantity,
      0,
    );

    const order = await prisma.order.create({
      data: {
        name,
        total,
        orderProducts: {
          create: normalizedItems,
        },
      },
      select: { id: true },
    });

    return {
      success: true,
      message: "Pedido realizado correctamente",
      orderId: order.id,
    };
  } catch (error) {
    console.error("Error creating order:", error);
    return {
      success: false,
      message: "No se pudo guardar el pedido. Intenta de nuevo.",
    };
  }
};
