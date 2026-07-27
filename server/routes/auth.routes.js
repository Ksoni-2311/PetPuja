import express from 'express'
import { loginAuth,signupAuth,logoutAuth,currentUser } from '../controllers/auth.controllers.js';
import { validate } from "../middleware/validate.js";
import { signupSchema, loginSchema } from "../schema/auth.schema.js";
import { protect } from '../middleware/verifyJWT.js';

const router=express.Router();

router.post('/login',validate(loginSchema),loginAuth)
router.post("/signup", validate(signupSchema), signupAuth);
router.post('/logout',logoutAuth)
router.get('/me',protect,currentUser)

export default router