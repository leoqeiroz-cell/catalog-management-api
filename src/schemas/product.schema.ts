import { z } from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Product name must contain at least 3 characters"),
  price: z
    .number()
    .positive("Product price must be positive"),
  categoryId: z.string().uuid("Category ID must be a valid UUID")
});

export const productQuerySchema = z.object({
  category: z.string().uuid("Category filter must be a valid UUID").optional()
});

export const productParamsSchema = z.object({
  id: z.string().uuid("Product ID must be a valid UUID")
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type ProductQuery = z.infer<typeof productQuerySchema>;
export type ProductParams = z.infer<typeof productParamsSchema>;
