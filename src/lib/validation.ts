import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export const registerSchema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export const productItemSchema = z.object({
  length: z.number().positive("La longitud debe ser mayor a 0"),
  height: z.number().positive("La altura debe ser mayor a 0"),
  width: z.number().positive("El ancho debe ser mayor a 0"),
  weight: z.number().positive("El peso debe ser mayor a 0"),
  content: z.string().min(1, "El contenido es requerido"),
});

export const orderSchema = z.object({
  recipient: z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    phone: z.string().min(8, "El teléfono debe tener al menos 8 caracteres"),
    address: z.string().min(5, "La dirección debe tener al menos 5 caracteres"),
    city: z.string().min(1, "La ciudad es requerida"),
    state: z.string().min(1, "El estado es requerido"),
    zipCode: z.string().min(1, "El código postal es requerido"),
  }),
  products: z.array(productItemSchema).min(1, "Debe incluir al menos un producto"),
  isCOD: z.boolean(),
  deliveryDate: z.string().datetime("Fecha inválida"),
  shippingType: z.enum(["STANDARD", "EXPRESS"]),
  expectedAmount: z.number().positive().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
