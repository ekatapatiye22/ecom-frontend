import express from 'express';
import { registration, login, logout, googleLogin, googleRegister } from '../controllers/authcontroller.js'; 

const authRoutes = express.Router();

authRoutes.post('/registration', registration); 
authRoutes.post('/login', login); 
authRoutes.get('/logout', logout); 
authRoutes.post('/googlelogin', googleLogin);  
authRoutes.post('/googleregister', googleRegister);

export default authRoutes;