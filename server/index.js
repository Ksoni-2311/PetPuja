import express from 'express'
import dotenv from 'dotenv'
import cookieParser from "cookie-parser";
import connectDB from './utils/db.js';


import authRoutes from "./routes/auth.routes.js"
import restaurantRoutes from "./routes/restaurant.routes.js"
import cartRoutes from "./routes/cart.routes.js"
import foodRoutes from "./routes/food.routes.js"


dotenv.config();


const app=express();


app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT=process.env.PORT ||8080


app.use('/api/auth',authRoutes)
app.use('/api/restaurants',restaurantRoutes)
app.use('/api/cart',cartRoutes)
app.use('/api/foods',foodRoutes)


app.listen(PORT,async()=>{
    await connectDB();
    console.log(`App is Listening  ${PORT}`)
})