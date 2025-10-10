import express from 'express';
import { registration, login, logout, googleLogin } from '../controllers/authcontroller.js'; 
import isAuth from '../middleware/isAuth.js';

const authRoutes = express.Router();

authRoutes.post('/registration', registration); 
authRoutes.post('/login', login); 
authRoutes.get('/logout', logout); 
authRoutes.post('/googlelogin', googleLogin);  

export default authRoutes;