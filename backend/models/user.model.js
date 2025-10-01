import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true

    },
    name:{
        type: String,
        required: true,
    },
    password:{
        type: String,   
        required: true
    },
    username:{
        type: String,
        required: true,

        unique: true
    },
    active:{
        type: Boolean,
        default: true
    },
    createdAt:{
        type: Date,
        default: new Date()
    },
  
    profilePic:{
        type: String,
        default:""
    },
    token:{
        type: String,
        default:""
    }


});

const User  = mongoose.model("User", userSchema);

export default User