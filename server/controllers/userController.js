import User from "../models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import Car from "../models/car.js";
import e from "express";

// Token Generation
const generateToken = (userId) => {
    const payload = userId;
    return jwt.sign(payload,process.env.JWT_SECRET);
}

//Register new user
export const registerUser = async (req,res) => {

    try {
        const {name,email,password} = req.body;

    if(!name || !email || !password || password.length < 8){
        res.json({success: false,message: "Provide all Required fields or the password length must be less then 8 digits." })
    }

    const userExist = await User.findOne({email});

    if(userExist)  res.json({success: false,message: "User already exist." });

    const hasedPassword = await bcrypt.hash(password,10);

    const user = await User.create({name,email,password:hasedPassword});

    const token = generateToken(user._id.toString());

    res.json({success:true,token})

    } catch (e) {
        console.log(e.message);
        res.status(401).json({success: false, message:`Error occured while Registering the new user : ${e.message}`})
    }    
}

// Login User 

export const loginUser = async (req,res) => {
    try {
        const {email,password} = req.body;
        if(!email || !password ) return res.josn({success: false , message: "Provide the required fields to login."})
        
        const user = await User.findOne({email});
        if(!user) return res.json({success:false,message:"User does not exist."})

        const isMatched = bcrypt.compare(password,user.password);
        if(!isMatched) return res.json({success: false , message: "Invalid Credentials"})

        const token = generateToken(user._id.toString());
        res.json({success:true, message:"User loged in successfully ",token})

    } catch (e) {
        console.log(`login Error ${e.message}`);
        res.json({success:false, message: `Error occured in LoginUser controller : ${e.message}`})
    }
}

//Get User Data using jwt token

export const getUserData = async (req,res) => {
    try {
        const {user} = req;
        res.json({success:true,user})
        
    } catch (error) {
        res.json({success:false, message: `Error occured in getUserData controller : ${e.message}`})
    }

}

//Get all Cars for the Frontend 
export const getCars = async (req,res) => {
    try {
        const cars = await Car.find({isAvailable: true});
        res.json({success:true,cars})
        
    } catch (error) {
        console.log(error.message);
        res.json({success:false, message: `Error occured in gettind Cars : ${e.message}`})
    }

}