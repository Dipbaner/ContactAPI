import express from 'express';
import bcrypt from 'bcryptjs';

import jwt from 'jsonwebtoken';

import mongoose from 'mongoose';
import { User } from '../model/User.js';


export const signup = async (req, res) => {

    const {name, email, password} = req.body;

    let checkUser = await User.findOne({ email });

    if(!checkUser){
        let hashPassword = await bcrypt.hash(password, 10);
        let user = await User.create({ 
            name, 
            email, 
            password : hashPassword
        });

        res.json({
            message : "User Registration Successfull",
            status : true
        });

    
    }
    else {
        res.json({
            message : "User Already Exist",
            status : false
        });
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    let checkUser = await User.findOne({ email });

    if(!checkUser){
        res.json({
            message : "User not found",
            status : false,
        });
    }
    else {
        let validUser = await bcrypt.compare(password, checkUser.password);

        if(validUser){
            let token = await jwt.sign({
                userId : checkUser._id,
            }, process.env.SECRET_KEY);
            res.json({
                message : "User logged in Successfully",
                status : true,
                token
            });
        }
        else {
            res.json({
                message : "Password is wrong",
                status : false,
            });
        }

    }
}