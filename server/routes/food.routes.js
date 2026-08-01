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
import { searchSchema } from "../schema/search.schema.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.post("/", protect, upload.fields([
    { name: "image", maxCount: 1 }
]), validate(createFoodSchema), createFood);

router.get("/",validate(searchSchema),
  getAllFoods);

router.get("/restaurant/:restaurantId", getRestaurantFoods);

router.get("/:foodId", getFoodById);

router.put("/:foodId", protect, updateFood);

router.delete("/:foodId", protect, deleteFood);

export default router;