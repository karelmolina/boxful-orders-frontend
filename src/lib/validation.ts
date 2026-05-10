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
  pickupAddress: z.string().min(1, "La dirección de recolección es requerida"),
  scheduledDate: z.string().datetime("Fecha inválida"),
  firstName: z.string().min(1, "El nombre es requerido"),
  lastName: z.string().min(1, "El apellido es requerido"),
  email: z.string().email("Correo inválido"),
  phone: z.string().min(1, "El teléfono es requerido"),
  deliveryAddress: z.string().min(1, "La dirección de entrega es requerida"),
  department: z.string().min(1, "El departamento es requerido"),
  municipality: z.string().min(1, "El municipio es requerido"),
  referencePoint: z.string().optional(),
  instructions: z.string().optional(),
  products: z.array(productItemSchema).min(1, "Debe incluir al menos un producto"),
  cod: z.object({ amount: z.number().positive() }).optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
