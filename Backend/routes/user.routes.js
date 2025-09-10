const express = require("express");
const router = express.Router();

router.post("/singup", (req,res)=> {
    const {fullName : {firstName,lastName}, email, password } = req.body;

    if(!firstName || !lastName || !email || !password){
        return res.status(400).json({error : "All Fields are Required"})
    }

    if(!firstName.length < 2 || !lastName.length < 2) {
        return res.status(400).json({error : "First Name and Last Name must be of two characters atlest"})
    }
})


module.exports = router;