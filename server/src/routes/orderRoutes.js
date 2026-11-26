import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderByIdOrNumber,
  cancelOrder
} from '../controllers/orderController.js';
import { verifyToken, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/', optionalAuth, createOrder);
router.get('/my-orders', verifyToken, getMyOrders);
router.get('/track/:identifier', getOrderByIdOrNumber);
router.post('/:id/cancel', verifyToken, cancelOrder);

export default router;
