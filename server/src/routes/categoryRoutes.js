import express from 'express';
import { getCategories, createCategory, deleteCategory } from '../controllers/categoryController.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCategories);
router.post('/', verifyToken, requireAdmin, createCategory);
router.delete('/:id', verifyToken, requireAdmin, deleteCategory);

export default router;
