import { z } from "zod";

export const createOrderSchema = z.object({
  body: z.object({
    deliveryAddress: z
      .string()
      .min(5, "Delivery address is required"),

    paymentMethod: z.enum(["COD", "ONLINE"]),
  }),
});
export const getOrderSchema = z.object({
  body: z.object({
    orderId: z.string().min(1, "Order ID is required"),
  }),
});
export const updateOrderStatusSchema = z.object({
  body: z.object({
    orderStatus: z.enum([
      "Pending",
      "Confirmed",
      "Preparing",
      "Out For Delivery",
      "Delivered",
      "Cancelled",
    ]),
  }),
});

export const cancelOrderSchema = z.object({
  body: z.object({
    orderId: z.string().min(1, "Order ID is required"),
  }),
});

export const getMyOrdersSchema = z.object({
  body: z.object({
    userId: z.string().min(1, "User ID is required"),
  }),
});

export const getRestaurantOrdersSchema = z.object({
  body: z.object({
    restaurantId: z.string().min(1, "Restaurant ID is required"),
  }),
});