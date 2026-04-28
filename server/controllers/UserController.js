import User from '../models/User.js';
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

//Signup
export const signUp = async (req, res) => {
    const user = req.body;

    if(!user.username || !user.email || !user.password){
         if(!user.password < 6 ){
            return res.status(400).json({success:false, message:'Password must be at least 6 character long'});
        }
        return res.status(400).json({success:false, message:'Please fill all fields'});
    }

    // const newUser = new User()

    try{
        const hashedPassword = await bcrypt.hash(user.password, 10);
        const newUser = new User({
            username: user.username, 
            email: user.email, 
            password: hashedPassword
        });

        await newUser.save();
        res.status(201).json({success:true, data: newUser});
      }catch(error){
        console.error("Error in registering new user", error.message);
        res.status(500).json({success:false, message:"Server Error"});
      }
};

//loginUser
export const signin = async (req,res) => {
    const {email, password} = req.body;

    try{
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({success:false, message:'User not found'});
            
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){ 
            return res.status(400).json({success: false, message:'Invalid credentials'});
        }
        const token = jwt.sign({userId: user._id, role: user.role}, process.env.JWT_SECRET, {expiresIn: '1d'});

        res.json({token, user:{id: user._id, role: user.role}});

        
    } catch(error){
        res.status(500).json({success: false, message: 'Server error'});
    }
};

//updateUser
export const updateUser = async(req,res) => {
    const {id} = req.params;
    const {username, email} = req.body;

    try{
        const updateUser = await User.findByIdAndUpdate(id, {username, email}, {new: true});
        res.status(200).json({success:true, data: updateUser})
    }catch(error){
        console.error("Error in updating user detail", error.message);
        res.status(500).json({success: false, message:'Server Error'});
    }
};

//deleteUser
export const deleteUser = async(req, res) => {
    try{
        const {id} = req.params;
        const user = await User.findByIdAndDelete(id);

        res.status(200).json({success:true, message:'User account deleted.'});
    }catch(error){
        console.error("Error in deleting user account", error.message);
        res.status(500).json({success:false, message:"Server error"});
    }
};