import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    username:{
        type: String,
        trim: true,
        require: true
    },

    email: {
        type: String,
        unique: true,
        require: true
    },

    password:{
        type: String,
        require: true,
        minlegth: 6
    },

    role:{
        type: String,
        enmu: ['user', 'admin'],
        default: 'user'
    },

    cart:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    },

    
})

const User = mongoose.model('User', UserSchema);
export default User; 