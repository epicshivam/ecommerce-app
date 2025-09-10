const express = require("express");
const router = express.Router();
const {createUser, loginUser} = require("../controllers/userController");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


router.post("/singup", (req,res)=> {
    const {fullName : {firstName,lastName}, email, password } = req.body;

    if(!firstName || !lastName || !email || !password){
        return res.status(400).json({error : "All Fields are Required"})
    }

    if(!firstName.length < 2 || !lastName.length < 2) {
        return res.status(400).json({error : "First Name and Last Name must be of two characters atlest"})
    }

    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format.' });
    }

    if (password.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    }
},createUser);


router.post("/login", (req,res)=>{
    const {email, password} = req.body;

    if(!email || !password) {
        return res.status(400).json({error : "All fields are Required"});
    }

    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format.' });
    }

    if (password.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    }
}, loginUser)


module.exports = router;