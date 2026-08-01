import { z } from "zod";

export const createRestaurantSchema = z.object({
    body: z.object({
        name: z
          .string()
          .trim()
          .min(3, "Restaurant name must be at least 3 characters")
          .max(100, "Restaurant name cannot exceed 100 characters"),

    description: z
      .string()
      .trim()
      .max(500, "Description cannot exceed 500 characters")
      .optional(),

    logo: z.string().url("Invalid logo URL").optional(),

    banner: z.string().url("Invalid banner URL").optional(),

    cuisine: z
      .array(z.string().trim().min(1))
      .min(1, "At least one cuisine is required"),

    address: z.object({
      street: z.string().trim().min(1, "Street is required"),

      city: z.string().trim().min(1, "City is required"),

      state: z.string().trim().min(1, "State is required"),

      pincode: z
        .string()
        .regex(/^[1-9][0-9]{5}$/, "Invalid Indian pincode"),
    }),

    deliveryTime: z.coerce
      .number({
        required_error: "Delivery time is required",
      })
      .positive("Delivery time must be greater than 0"),

    deliveryFee: z.coerce
      .number()
      .min(0, "Delivery fee cannot be negative")
      .optional(),

    minimumOrder: z.coerce
      .number()
      .min(0, "Minimum order cannot be negative")
      .optional(),
})
});

export const updateRestaurantSchema = z.object({
    body: z.object({
        name: z.string().trim().min(3).max(100).optional(),

    description: z.string().trim().max(500).optional(),

    logo: z.string().url().optional(),

    banner: z.string().url().optional(),

    cuisine: z.array(z.string()).optional(),

    address: z
      .object({
        street: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        pincode: z
          .string()
          .regex(/^[1-9][0-9]{5}$/)
          .optional(),
      })
      .optional(),

    deliveryTime: z.number().positive().optional(),

    deliveryFee: z.number().min(0).optional(),

    minimumOrder: z.number().min(0).optional(),

    isOpen: z.boolean().optional(),
})});

export const restaurantIdSchema = z.object({
  params: z.object({
    id: z.string().length(24, "Invalid Restaurant ID"),
  }),
});