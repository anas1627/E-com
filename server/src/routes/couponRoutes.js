import express from 'express';
import { validateCoupon, getCoupons, createCoupon, deleteCoupon } from '../controllers/couponController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/validate', validateCoupon);
router.get('/', getCoupons);
router.post('/', verifyToken, requireAdmin, createCoupon);
router.delete('/:id', verifyToken, requireAdmin, deleteCoupon);

export default router;
