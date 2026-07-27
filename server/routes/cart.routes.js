import express from "express";
import { protect } from "../middleware/verifyJWT.js";
import {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../controllers/cart.controllers.js";

const router = express.Router();

router.post("/add", protect, addToCart);

router.get("/", protect, getCart);

router.patch("/update", protect, updateCartItem);

router.delete("/remove/:foodId", protect, removeCartItem);

router.delete("/clear", protect, clearCart);

export default router;