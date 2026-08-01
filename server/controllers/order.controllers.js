import cartModel from "../model/cart.model.js";
import orderModel from "../model/order.model.js";
import restaurantModel from "../model/restaurant.model.js";

export const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;

    const { deliveryAddress, paymentMethod } = req.body;

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart is empty",
      });
    }

    if (cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const deliveryFee = 40;
    const tax = Math.round(cart.subtotal * 0.05);

    const totalAmount = cart.subtotal + deliveryFee + tax;

    const items = cart.items.map((item) => ({
      food: item.food,
      name: item.name,
      image: item.image,
      quantity: item.quantity,
      price: item.priceAtAddition,
    }));

    const order = await orderModel.create({
      customer: userId,
      restaurant: cart.restaurant,
      items,
      subtotal: cart.subtotal,
      deliveryFee,
      tax,
      totalAmount,
      deliveryAddress,
      paymentMethod,
    });

    await cartModel.findByIdAndDelete(cart._id);

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getMyOrders = async (req, res) => {
  try {

    // 1. Get logged in user id
      const user=req.user._id;
    // 2. Find all orders of this user
    const orders = await orderModel.findOne({customer: user});
    // 3. Sort latest first
    console.log("orders->",orders)
    // 4. Populate restaurant details (optional)

    // 5. If no orders found
    if(!orders){
      return res.status(404).json({
        status:false,
        message:"No orders"
      })
    }
    console.log("ordersId->",orders._id)
    // 6. Return orders
    return res.status(200).json({
      status:true,
      orders
    })

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const getOrderById = async (req, res) => {
  try {

    // 1. Get orderId from params
    const orderId=req.params.orderId
    console.log("orderId->",orderId)
    // 2. Get logged in user id
    const user=req.user._id;
    // 3. Find order
    const order = await orderModel.findById(orderId);
    // 4. Check order exists
    if(!order){
      return res.status(404).json({
        success: false,
        message: "Order not found"
      })
    }
    // 5. Verify this order belongs to logged in user
    const isOrder=await orderModel.findOne({customer:user,_id:orderId})
    console.log("isOrder->",isOrder)
    if(!isOrder){
      return res.status(403).json({
        success: false,
        message:"No such order available"
      })
      // 6. Return order
    return res.status(200).json(
      order
    )
  }} catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const cancelOrder = async (req, res) => {
  try {

    // 1. Get orderId
    const orderId=req.params.orderId;
    // 2. Get logged in user
    const userId =req.user._id
    // 3. Find order
    const order = await orderModel.findById(orderId);
    // 4. Check order exists
    if(!order){
      return res.status.json({
        status:false,
        message:"No avaialable order"
      })
    }
    // 5. Verify owner of order
    if(order.customer!=userId){
      return res.status(400).json({
        status:false,
        message:"No valid order"
      })
    }
    // 6. Check order is not already delivered
    if(order.orderStatus==="Delivered"){
      return res.status(400).json({
        status:false,
        message:"Order already delivered"
      })
    }
    // 7. Check order is not already cancelled
    if(order.orderStatus==="Cancelled"){
      return res.status(400).json({
        status:false,
        message:"No such orders available "
      })
    }
    
    // 8. Change status to Cancelled
    order.orderStatus="Cancelled"
    // 9. Save
    order.save();
    // 10. Return response
    return res.status(200).json({
      status:true,
      message:"Order cancelled successfully",
      order,

    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const getRestaurantOrders = async (req, res) => {
  try {

    // 1. Get logged in user
    const userId =req.user._id
    console.log("userId->",userId)
    // 2. Find restaurant owned by user
    const restaurant=await restaurantModel.findOne({owner:userId})
    // 3. Check restaurant exists
    if(!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }
    console.log("restaurant->",restaurant)
    // 4. Find all orders of this restaurant
    const orders = await orderModel.find({ restaurant: restaurant._id });

    // 5. Populate customer (optional)
    await orders.map(async (order) => {
      await order.populate("customer", "name email");
    });
    // 6. Sort newest first
    orders.sort((a,b)=>b.createdAt-a.createdAt)
    // 7. Return orders
    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
     return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {

    // 1. Get orderId
    const orderId = req.params.orderId;
    // 2. Get new status from body
    const { status } = req.body;
    // 3. Get logged in user
    const userId = req.user._id;
    // 4. Find restaurant owned by user
    const restaurant = await restaurantModel.findOne({ owner: userId });
    // 5. Check restaurant exists
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }
    // 6. Find order of this restaurant
    const order = await orderModel.findOne({ _id: orderId, restaurant: restaurant._id });
    // 7. Check order exists
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }
    // 8. Update order status
    order.orderStatus = status;
    // 9. Save
    await order.save();
    // 10. Return updated order
    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};