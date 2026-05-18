const express = require('express');
const { createProduct, deleteProduct, getProducts, updateProduct } = require('../controllers/ProductController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();
router.use(protect);
router.route('/').get(getProducts).post(createProduct);
router.route('/:id').put(updateProduct).delete(deleteProduct);
module.exports = router;
