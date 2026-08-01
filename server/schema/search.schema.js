import { z } from "zod";

export const searchSchema = z.object({
  query: z.object({
    q: z.string().trim().optional(),

    page: z.coerce
      .number()
      .int()
      .positive()
      .default(1),

    limit: z.coerce
      .number()
      .int()
      .positive()
      .max(100)
      .default(10),

    sort: z
      .enum([
        "price",
        "-price",
        "rating",
        "-rating",
        "createdAt",
        "-createdAt",
      ])
      .optional(),

    minPrice: z.coerce
      .number()
      .min(0)
      .optional(),

    maxPrice: z.coerce
      .number()
      .min(0)
      .optional(),

    veg: z.coerce
      .boolean()
      .optional(),

    category: z
      .string()
      .trim()
      .optional(),

    cuisine: z
      .string()
      .trim()
      .optional(),

    isOpen: z.coerce
      .boolean()
      .optional(),
  })
});