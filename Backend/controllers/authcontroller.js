// authcontroller.js

import User from "../model/usermodel.js"; 
import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken } from "../config/token.js"; 

export const registration = async (req, res) => {
    try {
       const { name, email, password } = req.body;
       const existUser = await User.findOne({email});
       
       if(existUser){
        return res.status(400).json({message: "User already exists"});
       }
       if(!validator.isEmail(email)){
        return res.status(400).json({message: "Enter valid email"});
       }
       if(password.length < 8){
        return res.status(400).json({message: "Password must be at least 8 characters"});
       }   
       
       let hashedPassword = await bcrypt.hash(password, 10);

       const user = await User.create({
        name,
        email,
        password: hashedPassword,
       });
       
       let token = await genToken(user._id);
       
       res.cookie("token", token, {
        httpOnly: true,
        secure: false, 
        sameSite: "lax",
        maxAge: 10 * 24 * 60 * 60 * 1000 
       });
       
       return res.status(201).json(user);
    } 
    catch (error) {
        console.error("Registration error:", error); 
        return  res.status(500).json({ message: `Registration error: ${error.message}` });
    }    
};


export const login = async (req, res) => {
    try {
        let { email, password } = req.body;
        let user = await User.findOne({email});
        
        if(!user){
            return res.status(404).json({message: "User not found"});
        }
        
        let isMatch = await bcrypt.compare(password, user.password);
        
        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"});
        }
        
        let token = await genToken(user._id);
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "lax",
            maxAge: 10 * 24 * 60 * 60 * 1000 
        });
        return res.status(201).json(user);
    } 
    
    catch (error) {
        console.error("Login error:", error);       
        return res.status(500).json({ message: `Login error: ${error.message}` });  
    }
};

    export const logout = async (req, res) => { 
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false, 
            sameSite: "lax",
        });
        return res.status(200).json({message: "Logout successful"});
    } catch (error) {
        console.error("Logout error:", error);       
        return res.status(500).json({ message: `Logout error: ${error.message}` });  
    }       
};


// Renamed from googleLogin, this will be used for registration
export const googleRegister = async (req, res) => { 
    try{
        let { name, email } = req.body;
        let user = await User.findOne({email});
        
        if(!user){
            user = await User.create({name, email});
        }
        
        let token = await genToken(user._id);
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "lax",
            maxAge: 10 * 24 * 60 * 60 * 1000 
        });
        return res.status(200).json(user);
    }
    catch(error){
        console.error("googleRegister error:", error);       
        return res.status(500).json({ message: `googleRegister: ${error.message}` });  
    }
};

// New function specifically for logging in existing users via Google
export const googleLogin = async (req, res) => { 
    try{
        let { email } = req.body;
        let user = await User.findOne({email});
        
        if(!user){
            return res.status(404).json({message: "User not found. Please register."});
        }
        
        let token = await genToken(user._id);
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "lax",
            maxAge: 10 * 24 * 60 * 60 * 1000 
        });
        return res.status(200).json(user);
    }
    catch(error){
        console.error("googleLogin error:", error);       
        return res.status(500).json({ message: `googleLogin: ${error.message}` });  
    }
};