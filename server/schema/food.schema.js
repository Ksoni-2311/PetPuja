import { z } from "zod";

export const createFoodSchema = z.object({
  body:z.object({
    name: z.string().min(2).max(100),

  description: z.string().max(500).optional(),

  category: z.string().min(1),

  price: z.coerce.number().positive(),

  veg: z.coerce.boolean().optional(),

  isAvailable: z.coerce.boolean().optional(),
  })
});