import { success } from "zod";
import foodModel from "../model/food.model.js";
import restaurantModel from "../model/restaurant.model.js";
import { deleteCache, getCache, setCache } from "../utils/cache.js";
import cloudinary from "../config/cloudinary.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

export const createFood = async (req, res) => {
    try {
        const userId = req.user._id;
        const { name, description, category, price, veg, isAvailable } = req.body

        const image = req.files.image?.[0];

        const restaurantId = await restaurantModel.findOne({ owner: userId })
        if (!restaurantId) {

            return res.status(404).json({
                status: false,
                message: "No valid restaurant"
            })
        }

        console.log("restId", restaurantId);
        let imageUrl = "";
        if (image) {
            const result = await uploadToCloudinary(
                image.buffer,
                "restaurants/food"
            );
            imageUrl = result.secure_url;
        }
        const food = await foodModel.create({
            restaurant: restaurantId._id,
            name,
            description,
            image: imageUrl,
            category,
            price,
            veg,
            isAvailable,
        })
        await deleteCache("food");
        await deleteCache(`food:restaurant:${restaurant._id}`);
        return res.status(200).json({
            success: true,
            message: `${food.name},created successfully`,
            food
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
export const getAllFoods = async (req, res) => {
    try {
        // find food either by restaurant or by name 
        const cacheKey = `foods:${JSON.stringify(req.query)}`;

        const cacheFood = await getCache(cacheKey); const {
            q,
            page,
            limit,
            category,
            veg,
            minPrice,
            maxPrice,
            sort,
        } = req.query;
        const query = {};

        // Search
        if (q) {
            query.name = {
                $regex: q,
                $options: "i",
            };
        }

        // Category
        if (category) {
            query.category = category;
        }

        // Veg
        if (veg !== undefined) {
            query.veg = veg;
        }

        // Price
        if (minPrice || maxPrice) {
            query.price = {};

            if (minPrice)
                query.price.$gte = Number(minPrice);

            if (maxPrice)
                query.price.$lte = Number(maxPrice);
        } if (cacheFood) {
            return res.status(200).json({
                status: true,
                food: cacheFood
            })
        }

        const skip = (page - 1) * limit;

        const totalItems = await foodModel.countDocuments(query);

        let food = foodModel.find(query);

        if (sort) {
            food = food.sort(sort);
        }

        food = await food
            .skip(skip)
            .limit(Number(limit)); if (food.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "No food available"
                })
            }
        const response = {
            success: true,
            page: Number(page),
            limit: Number(limit),
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            food,
        };

        await setCache(cacheKey, response);
        return res.status(200).json(response);
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
export const getRestaurantFoods = async (req, res) => {
    try {
        const id = req.params.restaurantId;
        const cachedFood = await getCache(`food:restaurant:${id}`);
        if (cachedFood) {
            return res.status(200).json({
                status: true,
                food: cachedFood
            })
        }
        const food = await foodModel.find({ restaurant: id })
        if (food.length === 0)
            return res.status(404).json({
                status: false,
                message: "No foods available for this restaurant",
            })
        await setCache(`food:restaurant:${id}`, food);
        return res.status(200).json({
            success: true,
            food,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
export const getFoodById = async (req, res) => {
    try {
        const { foodId } = req.params;
        const cachedFood = await getCache(`food:${foodId}`);
        if (cachedFood) {
            return res.status(200).json({
                status: true,
                food: cachedFood
            })
        }
        const food = await foodModel.findById(foodId);

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }
        await setCache(`food:${foodId}`, food)
        return res.status(200).json({
            success: true,
            food,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
export const updateFood = async (req, res) => {
    try {
        const userId = req.user._id;
        const { foodId } = req.params;

        const {
            name,
            description,
            category,
            price,
            veg,
            isAvailable,
        } = req.body;

        const image = req.files?.image?.[0];

        const restaurant = await restaurantModel.findOne({ owner: userId });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        const food = await foodModel.findOne({
            _id: foodId,
            restaurant: restaurant._id,
        });

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }

        if (image) {
            const result = await uploadToCloudinary(
                image.buffer,
                "restaurants/food"
            );

            food.image = result.secure_url;

        }

        if (name !== undefined) food.name = name;
        if (description !== undefined) food.description = description;
        if (category !== undefined) food.category = category;
        if (price !== undefined) food.price = price;
        if (veg !== undefined) food.veg = veg;
        if (isAvailable !== undefined) food.isAvailable = isAvailable;

        await food.save();
        await deleteCache(`food:${food._id}`);
        await deleteCache("food");
        await deleteCache(`food:restaurant:${food.restaurant}`);
        return res.status(200).json({
            success: true,
            message: "Food updated successfully",
            food,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
export const deleteFood = async (req, res) => {
    try {
        const userId = req.user._id;
        const { foodId } = req.params;

        const restaurant = await restaurantModel.findOne({
            owner: userId,
        });

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        const food = await foodModel.findOneAndDelete({
            _id: foodId,
            restaurant: restaurant._id,
        });

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }
        await deleteCache(`food:${food._id}`);
        await deleteCache("food");
        await deleteCache(`food:restaurant:${food.restaurant}`); return res.status(200).json({
            success: true,
            message: "Food deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};