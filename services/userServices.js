const User = require("../models/userModel");
const createUser = async (req,res)=>{
        console.log("entered teh createUser function");
        
        const newUser = await User.create(req.body);
        res.status(201).json({ status: "success", data: newUser });
}

const getAllUsers = async (req,res)=>{
       const users = await User.find();
       res.status(200).json({ status: "success", data: users });
}

module.exports = { createUser, getAllUsers };