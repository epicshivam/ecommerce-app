const User = require("../models/user.model");
const authService = require("../services/authService");
const jwt = require("jsonwebtoken")

async function createUser(req,res) {
    try {
        
        const {fullName:{firstName, lastName}, email, password} = req.body;

        const exisitingUser = await User.findOne({email});

        if(exisitingUser) {
            return res.status(409).json({message : "Email is already in use"});
        }

        const hashedPassword = await authService.hashPassword(password);

        const newUser = new User({
            firstName,
            lastName,
            email,
            password:hashedPassword
        });

        await newUser.save();

        const token = jwt.sign({id: newUser._id}, process.env.JWT_SECRET, {expiresIn : '24h'});

        return res.status(201).json({message : "User registered successfully", user : {firstName, lastName, email}, token});

    } catch (error) {
        console.error(error);
        return res.status(500).json({error: "Server Error. Please try again later"})
    }
}

async function loginUser(req,res) {
    try {
        const {email, password} = req.body;

        const existingUser  = await User.findOne({email});

        if(!existingUser ){
            return res.status(400).json({message : "Invalid email or password" })
        }

        const passwordCheck = await authService.comparePassword(password, existingUser.password);

        if(!passwordCheck) {
            return res.status(400).json({message : "Invalid email or password" })
        }

        const token = jwt.sign({id:existingUser._id}, process.env.JWT_SECRET, {expiresIn : '24h'})

        return res.status(200).json({message : "User Logged in successfully", user : {firstName : existingUser.firstName, lastName : existingUser.lastName, email}, token});

    } catch (error) {
        console.error(error);
        return res.status(500).json({error: "Server Error. Please try again later"})
    }
}


module.exports = {createUser, loginUser};