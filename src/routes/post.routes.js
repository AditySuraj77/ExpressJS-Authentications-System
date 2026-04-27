const express = require("express");
const jwt = require("jsonwebtoken")
const userModel = require('../models/user.model');
require("dotenv").config()



const router = express.Router();

router.post("/create", async (req, res)=>{

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message:"UnAuthorized"
        })
        
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKENS)
        console.log(decoded);

        const user = await userModel.findOne({
            _id: decoded.id
        })

        console.log(user);
        
        
        
    } catch (error) {
        res.status(401).json({
            message:"Token Invalid !"
        })
        
    }

    console.log("Post Created Successfully");

})

module.exports = router;