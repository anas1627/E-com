import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import { getProductReviews, addReview } from '../controllers/reviewController.js';
import { verifyToken, requireAdmin, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', verifyToken, requireAdmin, createProduct);
router.put('/:id', verifyToken, requireAdmin, updateProduct);
router.delete('/:id', verifyToken, requireAdmin, deleteProduct);

// Reviews sub-route
router.get('/:productId/reviews', getProductReviews);
router.post('/:productId/reviews', optionalAuth, addReview);

export default router;
