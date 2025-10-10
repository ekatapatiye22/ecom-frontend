import express from 'express';
const router = express.Router();
import { getProducts, createProduct, searchProducts } from '../controllers/productController.js';

router.get('/', getProducts);
router.post('/', createProduct);
router.get('/search', searchProducts); // New search route

export default router;
