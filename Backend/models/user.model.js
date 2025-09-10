const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName : {
        firstName : {
            type:String,
            required:true,
        },
        lastName : {
            type:String,
            required:true,
        }
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type:String,
        required: true,
    },
    role : {
        type: String,
        enum : ['User', 'Admin'],
        default:'User'
    },
    whishList : [
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Product"
        }
    ]

}, {timestamps : true} )

const userModel = mongoose.Model('user', userSchema);

module.exports = userModel;