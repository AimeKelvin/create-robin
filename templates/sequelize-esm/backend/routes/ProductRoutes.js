import express from 'express';
import { createProduct, deleteProduct, getProducts, updateProduct } from '../controllers/ProductController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.use(protect);
router.route('/').get(getProducts).post(createProduct);
router.route('/:id').put(updateProduct).delete(deleteProduct);
export default router;
