import foodModel from "../model/food.model.js";
import restaurantModel from "../model/restaurant.model.js";
import cloudinary from "../utils/cloudinary.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

export const createFood = async (req, res) => {
    try {
        const userId = req.user._id;
        const { name, description, category, price, veg, isAvailable } = req.body

        const image=req.files.image?.[0];

        const restaurantId = await restaurantModel.findOne({ owner: userId })
        if (!restaurantId){

            return res.status(404).json({
                status: false,
                message: "No valid restaurant"
            })
        }
            
        console.log("restId",restaurantId);
        let imageUrl="";
        if(image){
            const result=await uploadToCloudinary(
                image.buffer,
                "restaurants/food"
            );
            imageUrl=result.secure_url;
        }
        const food=await foodModel.create({
            restaurant:restaurantId._id,
            name,
            description,
            image:imageUrl,
            category,
            price,
            veg,
            isAvailable,
        })
        return res.status(200).json({
            success:true,
            message:`${food.name},created successfully`,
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
        const food = await foodModel.find();
        if (!food)
            return res.status(404).json("No items available")
        return res.status(200).json({
            status: true,
            food
        })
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
        const food = await foodModel.find({ restaurant: id })
        if (food.length === 0)
            return res.status(404).json({
                status: false,
                message: "No foods available for this restaurant",
            })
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

        const food = await foodModel.findById(foodId);

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }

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

      food.image = result.secure_url; // or result if your helper returns only the URL
    }

    if (name !== undefined) food.name = name;
    if (description !== undefined) food.description = description;
    if (category !== undefined) food.category = category;
    if (price !== undefined) food.price = price;
    if (veg !== undefined) food.veg = veg;
    if (isAvailable !== undefined) food.isAvailable = isAvailable;

    await food.save();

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

        return res.status(200).json({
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