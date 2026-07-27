import express from "express";
import { protect } from "../middleware/verifyJWT.js";
import {
    createFood,
    getAllFoods,
    getFoodById,
    getRestaurantFoods,
    updateFood,
    deleteFood,
} from "../controllers/food.controllers.js";
import { validate } from "../middleware/validate.js";
import { createFoodSchema } from "../schema/food.schema.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

// Create Food
router.post("/", protect, upload.fields([
    { name: "image", maxCount: 1 }
]), validate(createFoodSchema), createFood);

// Get all foods
router.get("/", getAllFoods);

// Get all foods of a restaurant
router.get("/restaurant/:restaurantId", getRestaurantFoods);

// Get single food
router.get("/:foodId", getFoodById);

// Update food
router.put("/:foodId", protect, updateFood);

// Delete food
router.delete("/:foodId", protect, deleteFood);

export default router;