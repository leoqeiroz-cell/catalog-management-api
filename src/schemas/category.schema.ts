import { z } from "zod";

export const categoryQueryPaginationSchema = z.object({
  page: z.coerce
    .number()
    .int("Page must be an integer")
    .positive("Page must be positive")
    .default(1),
  size: z.coerce
    .number()
    .int("Size must be an integer")
    .positive("Size must be positive")
    .max(100, "Size must be less than or equal to 100")
    .default(10)
});

export const categoryParamsSchema = z.object({
  id: z.string().uuid("Category ID must be a valid UUID")
});

export const createCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Category name must contain at least 3 characters")
});

export const updateCategorySchema = createCategorySchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field must be provided"
  }
);

export type CategoryPaginationQuery = z.infer<typeof categoryQueryPaginationSchema>;
export type CategoryParams = z.infer<typeof categoryParamsSchema>;
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
