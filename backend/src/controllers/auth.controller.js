import bcrypt from 'bcryptjs'

import { User } from '../models/user.model.js'
import { generateToken } from '../lib/utils.js';
import { cloudinary } from '../lib/cloudinary.js';

export const signup = async (req, res) => {
    if(!req.body){
        return res.status(400).json({
            message : "Request body is missing."
        })
    }

    const {email, fullName, password} = req.body; 

    try {
        if(!email || !fullName || !password){
            return res.status(400).json({
                message : "All fields required"
            })
        }
        if(password.length < 6){
            return res.status(400).json({
                message : "Password must be at least 6 characters."
            })
        }

        const userExist = await User.findOne({email});

        if(userExist){
            return res.status(400).json({
                message : "Email already exist."
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            email,
            fullName,
            password : hashedPassword
        })
        if(!newUser){
            return res.status(500).json({
                message : "Error creating user."
            })
        }
        await newUser.save();
        generateToken(newUser._id, res);

        res.status(201).json({
            _id : newUser._id,
            email : newUser.email,
            fullName : newUser.fullName
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message : "Internal server error."
        })
    }
}


export const login = async (req, res) => {
    if(!req.body){
        return res.status(400).json({
            message : "Request body is missing."
        })
    }
    
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "Invallid credentials." })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invallid credentials." })
        }
        generateToken(user._id, res);

        res.status(201).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic
        });

    } catch (error) {
        console.log("Error in login controller: ", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", {
            maxAge: 0
        });
        res.status(200).json({ message: "Logged out successfully." })

    } catch (error) {
        console.log("Error in logout controller: ", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const updateProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const {profilePic} = req.body;

        if(!profilePic){
            return res.status(400).json({ message: "Profile picture is required." })
        }

        const uploadResponse = await cloudinary.uploader.upload(profilePic);

        const updatedUser = await User.findByIdAndUpdate(userId, {
            profilePic : uploadResponse.secure_url
        }, {new : true});

        res.status(200).json(updatedUser);
    } catch (error) {
        console.log("Error in updateProfile controller: ", error.message);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

export const checkAuth = (req, res) => {
    try {
        res.status(200).json(req.user);
    } catch (error) {
        res.status(500).json({ 
            message: "Internal server error",
            error: error.message
     });
    }
}

