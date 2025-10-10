import express from 'express';
import isAuth from '../middleware/isAuth.js';
import { getCurrentUser, clearCart } from '../controllers/userController.js';

let userRoutes = express.Router();

userRoutes.get('/currentuser', isAuth, getCurrentUser); 
userRoutes.post('/clearcart', isAuth, clearCart);

export default userRoutes; 