import express from 'express'
import { getRestaurant,createRestaurant,getRestaurantById,deleteRestaurant,updateRestaurant} from '../controllers/restaurant.controllers.js';
import { validate } from '../middleware/validate.js';
import { createRestaurantSchema, restaurantIdSchema, updateRestaurantSchema } from '../schema/restaurant.schema.js';
import { protect } from '../middleware/verifyJWT.js';
import upload from '../middleware/upload.middleware.js';
const router=express.Router();

router.get('/',getRestaurant)
router.post('/create-restaurant',protect, upload.fields([
        { name: "logo", maxCount: 1 },
        { name: "banner", maxCount: 1 }
    ]),validate(createRestaurantSchema),createRestaurant)
router.get('/:id',getRestaurantById)
router.put('/:id',protect,validate(updateRestaurantSchema),updateRestaurant)
router.delete('/:id',protect,deleteRestaurant)

export default router;