import { string, types } from "joi";
import mongoose  from "mongoose";


const userSchema = new mongoose.Schema({
    name: {
        types: String,
        trim: true,
        minlength: 2,
        maxlength: 50,
        required: [true, "Name is required"]

    },
    email: {
        types: String,
        trim: true,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,

    },
    password:{
        type: String,
        required: [true, "Password is required"],
        minlength: 8,
        select: false,
        //we know//


    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    isverified: {
        type: Boolean,
        default: false,
    },
    verificationToken: {
        type: String,
        select: false,

    },
     refreshToken: {
        type: String,
        select: false,
    },
    resetPasswordtoken: {   
        type: String,   
    },
    resetpasswwordExpires: {
        type: Date,
        select: false,
    }
},{timestamps: true})


export default mongoose.model("User", userSchema)

