import express from 'express';
const router = express.Router();
import { protect } from '../middleware/authMiddleware.js';
import {register,loginUser,getuser} from '../controllers/authController.js'

router.post('/register',register)
router.post('/login',loginUser)
router.get('/getuser',protect,getuser)
export default router;
