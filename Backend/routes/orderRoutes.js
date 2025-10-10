import express from 'express';
import { createOrder, getMyOrders } from '../controllers/orderController.js';
import isAuth from '../middleware/isAuth.js';

const router = express.Router();

router.post('/', isAuth, createOrder);
router.get('/myorders', isAuth, getMyOrders);

export default router;
