import express from "express";
import { protect } from "../middleware/verifyJWT.js";
import { validate } from "../middleware/validate.js";

import {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getRestaurantOrders,
  updateOrderStatus,
} from "../controllers/order.controllers.js";

import {
  createOrderSchema,
  getOrderSchema,
  updateOrderStatusSchema,
} from "../schema/order.schema.js";

const router = express.Router();

// Place a new order
router.post(
  "/",
  protect,
  validate(createOrderSchema),
  createOrder
);

// Get logged-in user's orders
router.get(
  "/my-orders",
  protect,
  getMyOrders
);
// Restaurant Owner Routes

// Get all orders for owner's restaurant
router.get(
  "/restaurant",
  protect,
  getRestaurantOrders
);

// Get a particular order
router.get(
  "/:orderId",
  protect,
  getOrderById
);

// Cancel an order
router.patch(
  "/:orderId/cancel",
  protect,
  cancelOrder
);


// Update order status
router.patch(
  "/:orderId/status",
  protect,
  validate(updateOrderStatusSchema),
  updateOrderStatus
);



export default  router