 import express from 'express';
 const router = express.Router();
 import { my_orders,place_Order } from '../controllers/orderController.js';
 import { protect } from '../middleware/authMiddleware.js';
 import { getEventById, getEvents } from '../controllers/eventController.js';


router.get('/my_orders',protect,my_orders)
router.get('/events',protect,getEvents)
router.post('/place-order', protect, place_Order);
router.get('/events/:id', protect, getEventById);


export default router