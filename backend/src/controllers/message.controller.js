import { Message } from '../models/message.model.js'
import { User } from '../models/user.model.js'
import { cloudinary } from '../lib/cloudinary.js';
import { getReceiverSocketId, io } from '../lib/socket.js';

export const getUsersForSidebar = async (req, res)=>{
    try {
        const loggedInUserId = req.user._id;
        const filteredUsers = await User.find({ _id : {$ne : loggedInUserId}}).select("-password");

        res.status(200).json(filteredUsers);
    } catch (error) {
        res.status(500).json({
            message : "Error fetching users for sidebar",
            error : error.message
        });
    }
}

export const getMessages = async (req, res)=>{
    try {
        const senderId = req.user._id;
        const receiverId = req.params.id;

        const messages = await Message.find({
            $or : [
                { senderId : senderId, receiverId : receiverId},
                { senderId : receiverId, receiverId : senderId}
            ]
        });

        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({
            message : "Error fetching messages",
            error : error.message
        });
    }
}

export const sendMessage = async (req, res)=>{
    try {
        const senderId = req.user._id;
        const receiverId = req.params.id;
        const {text, image} = req.body;

        let imageUrl = "";
        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = new Message({senderId, receiverId, text, image : imageUrl});
        await newMessage.save({validateBeforeSave : false});

        const receiverSocketId = getReceiverSocketId(receiverId);
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        res.status(201).json(newMessage);
    } catch (error) {
        console.error("Error sending message:", error);
        res.status(500).json({
            message : "Error sending message",
            error : error.message
        });
    }
}
