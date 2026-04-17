 import express from 'express';
 const router = express.Router();
 import {getPortfolio} from '../controllers/userController.js'
 import { protect } from '../middleware/authMiddleware.js';


router.get('/portfolio',protect,getPortfolio)

export default router