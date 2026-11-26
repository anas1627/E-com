import express from 'express';
import { getBrands, createBrand, deleteBrand } from '../controllers/brandController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getBrands);
router.post('/', verifyToken, requireAdmin, createBrand);
router.delete('/:id', verifyToken, requireAdmin, deleteBrand);

export default router;
