import express from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../model/User.js';

export const isAuthenticate = async (req, res, next) => {
    
    const token = req.headers['auth'];

    if(!token){
        res.json({
            message : "Not Authorised, please login",
            status : false,
        });
    }
    else {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        let userId = decoded.userId;

        if(userId){
            let findUser = await User.findOne({ _id:userId });

            if(!findUser){
                res.json({
                    message : "User not find",
                    status : false,
                });
            }
            req.userData = findUser;

            next();
        }
    }

};