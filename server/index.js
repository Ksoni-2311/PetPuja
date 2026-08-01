import express from 'express'
import dotenv from 'dotenv'
import cookieParser from "cookie-parser";
import connectDB from './config/db.js';

import authRoutes from "./routes/auth.routes.js"
import restaurantRoutes from "./routes/restaurant.routes.js"
import cartRoutes from "./routes/cart.routes.js"
import foodRoutes from "./routes/food.routes.js"
import orderRoutes from "./routes/order.routes.js"
import redisClient from './config/redis.js';

dotenv.config();

const app=express();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

const PORT=process.env.PORT ||8080


app.use('/api/auth',authRoutes)
app.use('/api/restaurants',restaurantRoutes)
app.use('/api/cart',cartRoutes)
app.use('/api/foods',foodRoutes)
app.use('/api/orders',orderRoutes)


app.listen(PORT,async()=>{
    await connectDB();
    console.log(`App is Listening  ${PORT}`)
    console.log(`Redis URL: ${process.env.REDIS_URL}`);
})