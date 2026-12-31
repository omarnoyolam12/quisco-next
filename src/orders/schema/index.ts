import { z } from "zod";

export const CreateOrderItemSchema = z.object({
  productId: z.string().uuid("ID de producto inválido"),
  quantity: z
    .number()
    .int("La cantidad debe ser un número entero")
    .positive("La cantidad debe ser mayor a 0")
    .max(99, "La cantidad máxima por producto es 99"),
});

export const CreateOrderSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "El nombre es obligatorio")
    .max(80, "El nombre no puede superar los 80 caracteres"),
  orderProducts: z
    .array(CreateOrderItemSchema)
    .min(1, "Debes agregar al menos un producto"),
});

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;
