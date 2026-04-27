const userModel = require('../models/user.model');
const jwt = require("jsonwebtoken")
require("dotenv").config()



async function registerUser(req,res){
    const {username, email, password} = req.body;


    const isUserAlreadyexist = await userModel.findOne({
        email
    })

    if (isUserAlreadyexist) {
        res.status(409).json({
            message:"User Already Exists !"
        })
        
    }

    const user = await userModel.create({
        username, email, password
    })

    const token = jwt.sign({
        id:user._id
    },process.env.JWT_TOKENS)

    res.cookie("token",token)

    res.status(201).json({
        message:"User Register Successfully",
        user
    })
}

module.exports = {registerUser}