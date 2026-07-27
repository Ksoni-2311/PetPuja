import cartModel from "../model/cart.model.js";
import foodModel from "../model/food.model.js";

import { calculateSubtotal } from "../utils/cart.service.js";

export const addToCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const { foodId, quantity = 1 } = req.body;
        console.log("addtocart called");
        
        // Find food
        const food = await foodModel.findById(foodId).populate("restaurant");

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found",
            });
        }

        // Find user's cart
        let cart = await cartModel.findOne({ user: userId });

        // Create new cart if it doesn't exist
        if (!cart) {
            cart = await cartModel.create({
                user: userId,
                restaurant: food.restaurant._id,
                items: [
                    {
                        food: food._id,
                        name: food.name,
                        image: food.image,
                        quantity,
                        priceAtAddition: food.price,
                    },
                ],
                subtotal: quantity * food.price,
            });

            return res.status(201).json({
                success: true,
                message: "Cart created successfully",
                cart,
            });
        }

        // Check restaurant
        if (cart.restaurant.toString() !== food.restaurant._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "Cart already contains items from another restaurant.",
            });
        }

        // Check if food already exists in cart
        const existingItem = cart.items.find(
            (item) => item.food.toString() === foodId
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                food: food._id,
                name: food.name,
                image: food.image,
                quantity,
                priceAtAddition: food.price,
            });
        }

        // Recalculate subtotal
        cart.subtotal = calculateSubtotal(cart.items);

        // Save cart
        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Item added to cart successfully",
            cart,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
export const getCart = async (req, res) => {
    try {

        // find cart
        const userId = req.user._id;
        const cart = await cartModel.findOne({ user: userId });
        if (!cart) {
            return res.status(404).json({
                status: "not found",
                message: "Cart is empty"
            })
        }
        // populate food if required

        // return cart
        return res.status(200).json({
            status: "success",
            cart
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
export const updateCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { foodId, quantity } = req.body;

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const item = cart.items.find(
      (item) => item.food.toString() === foodId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(
        (item) => item.food.toString() !== foodId
      );
    } else {
      item.quantity = quantity;
    }

    if (cart.items.length === 0) {
      await cart.deleteOne();

      return res.status(200).json({
        success: true,
        message: "Cart is now empty and has been removed",
      });
    }

    cart.subtotal = calculateSubtotal(cart.items);

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const removeCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { foodId } = req.params;

    // Find cart
    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // Check if item exists
    const itemExists = cart.items.some(
      (item) => item.food.toString() === foodId
    );

    if (!itemExists) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    // Remove item
    cart.items = cart.items.filter(
      (item) => item.food.toString() !== foodId
    );

    // If cart becomes empty, delete it
    if (cart.items.length === 0) {
      await cart.deleteOne();

      return res.status(200).json({
        success: true,
        message: "Cart is now empty and has been removed",
      });
    }

    // Recalculate subtotal
    cart.subtotal = calculateSubtotal(cart.items);

    // Save cart
    await cart.save();

    // Return updated cart
    return res.status(200).json({
      success: true,
      message: "Item removed successfully",
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const clearCart = async (req, res) => {
    try {

        // find cart
        const userId = req.user._id;
        const cart = await cartModel.findOneAndDelete({ user: userId });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart is empty"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Cart cleared successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};