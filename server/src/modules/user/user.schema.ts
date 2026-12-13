import mongoose from "mongoose";
import { required } from "zod/mini";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,

    },
    email: {
        stye: String,
        unique: true,
        required: true
    },
    phone: {
        type: Number,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["Admin", "User"],
        required: true
    },
    dob: {
        type: Date,

    },
    password: {
        type: String,
        required: true
    },
    Refresh_Token: {
        type: String,

    },
}, { timestamps: true })

const User = mongoose.model("Users", userSchema)

export default User;