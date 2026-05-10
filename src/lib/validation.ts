import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export const registerSchema = z.object({
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  gender: z.enum(["male", "female", "other"], { message: "Género inválido" }),
  dateOfBirth: z.string().min(1, "La fecha de nacimiento es requerida"),
  email: z.string().email("Correo inválido"),
  countryCode: z.string().min(1, "El código de país es requerido"),
  phoneNumber: z.string().min(7, "El número de whatsapp debe tener al menos 7 dígitos"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
  confirmPassword: z.string().min(8, "La confirmación debe tener al menos 8 caracteres"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

export const productItemSchema = z.object({
  length: z.number().positive("La longitud debe ser mayor a 0"),
  height: z.number().positive("La altura debe ser mayor a 0"),
  width: z.number().positive("El ancho debe ser mayor a 0"),
  weight: z.number().positive("El peso debe ser mayor a 0"),
  content: z.string().min(1, "El contenido es requerido"),
});

export const orderSchema = z.object({
  pickupAddress: z.string().min(5, "La dirección de recolección debe tener al menos 5 caracteres"),
  recipient: z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    phone: z.string().min(8, "El teléfono debe tener al menos 8 caracteres"),
    email: z.string().email("Correo inválido"),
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
