import restaurantModel from "../model/restaurant.model.js";
import { deleteCache, getCache, setCache } from "../utils/cache.js";
import redisClient from "../config/redis.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

export { getRestaurant, createRestaurant, getRestaurantById, deleteRestaurant, updateRestaurant }

const getRestaurant = async (req, res) => {
    try {
        const restaurant = await restaurantModel.find()
        if (!restaurant) return res.json(
            "Error in finding restaurant"
        )
        return res.json({
            restaurant
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
const createRestaurant = async (req, res) => {
    try {
        const {
            name,
            description,
            cuisine,
            address,
            deliveryTime,
            deliveryFee,
            minimumOrder,
        } = req.body;

        const logo = req.files.logo?.[0];
        const banner = req.files.banner?.[0];

        const owner = req.user._id;

        const existingRestaurant = await restaurantModel.findOne({ owner });

        if (existingRestaurant) {
            
            return res.status(400).json({
                success: false,
                message: "You already own a restaurant.",
            });

        }

        let logoUrl = "";
        let bannerUrl = "";

        if (logo) {
            const result = await uploadToCloudinary(
                logo.buffer,
                "restaurants/logos"
            );

            logoUrl = result.secure_url;
        }

        if (banner) {
            const result = await uploadToCloudinary(
                banner.buffer,
                "restaurants/banners"
            );

            bannerUrl = result.secure_url;
        }

        const restaurant = await restaurantModel.create({
            owner,
            name,
            description,
            logo: logoUrl,
            banner: bannerUrl,
            cuisine,
            address,
            deliveryTime,
            deliveryFee,
            minimumOrder,
        });

        return res.status(201).json({
            success: true,
            message: "Restaurant created successfully.",
            data: restaurant,
            id: restaurant._id
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
const getRestaurantById = async (req, res) => {
    try {
        // Doubt: we need to give full details of the restaurant when someone ask for this
        const id = req.params.id;
        // redis caching implementation
        const cacheKey = `restaurant:${id}`;
        const cachedRestaurant = await getCache(cacheKey);
        if (cachedRestaurant) {
            return res.status(200).json({
                success: true,
                source: "Redis",
                restaurant: cachedRestaurant,
            });
        }
        const data = await restaurantModel.findById(id);
        if (!data) return res.status(404).json("No restaurant found")
        await setCache(cacheKey, data, 3600); // Cache for 1 hour
        return res.json({
            name: data.name,
            logo: data.logo,
            rating: data.rating,
            isOpen: data.isOpen,
            isVerified: data.isVerified
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
const deleteRestaurant = async (req, res) => {
    try {
        const owner = req.user._id;
        console.log("owner", owner);

        const restaurant = await restaurantModel.findOneAndDelete({ owner });
        console.log("restaurant", restaurant);

        if (!restaurant)
            return res.json("No restaurants to delete");
        await deleteCache(`restaurant:${restaurant._id}`)
        return res.status(200).json({
            message: `${restaurant.name} deleted successfully`
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}
const updateRestaurant = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);

        const restaurant = await restaurantModel.findById(id);

        console.log("Restaurant", restaurant);
        console.log("Restaurant", !restaurant);
        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found",
            });
        }

        const updatedRestaurant = await restaurantModel.findByIdAndUpdate(
            id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true,
            }
        );
        // setCache(`restaurant:id`)

        return res.status(200).json({
            success: true,
            message: "Restaurant updated successfully",
            data: updatedRestaurant,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
