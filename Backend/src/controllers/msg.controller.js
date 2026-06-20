const { validationResult } = require("express-validator");
const { uploadAttachmentFromBuffer } = require('../lib/uploadattachment.js') ;
const Message = require("../models/message_model.js");
const User = require("../models/user_model.js");
const { getReceiverSocketId, io } = require("../lib/socket.js");

const getallcontacts = async (req, res) => {
    try {
        const userId = req.user._id;
        if (!userId) {
            return res.status(400).json({ status: "failed", message: "User is not authenticated" });
        }
        const filteredusers = await User.find({ _id: { $ne: userId } }).select('username email avatar');
        if (!filteredusers) {
            return res.status(404).json({ status: "failed", message: "No contacts found" });
        }
        res.status(200).json({ status: "success", data: filteredusers });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Internal server error" });
    }
};

const getmessagebyuserid = async (req, res) => {
    try {
        const error = validationResult(req);
        if (!error.isEmpty()) {
            return res.status(400).json({
                status: "failed",
                errors: error.array()
            });
        }
        const { id } = req.params;
        const userId = req.user._id;
        if (!userId) {
            return res.status(400).json({ status: "failed", message: "User is not authenticated" });
        }
        const another_user = await User.findById(id);
        if (!another_user) {
            return res.status(400).json({ status: "failed", message: "Another user not found" });
        }
        const messages = await Message.find({
            $or: [
                { sender: userId, receiver: id },
                { sender: id, receiver: userId }
            ]
        }).sort({ createdAt: 1 });
        if (!messages) {
            return res.status(404).json({ status: "failed", message: "Messages not found" });
        }
        res.status(200).json({ status: "success", data: messages });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Internal server error" });
    }
};

const sendmessage = async (req, res) => {
    try {
        const error = validationResult(req);
        if (!error.isEmpty()) {
            return res.status(400).json({
                status: "failed",
                errors: error.array()
            });
        }
        const { id } = req.params;
        const { content } = req.body;
        const userId = req.user._id;

        if (!userId) {
            return res.status(400).json({ status: "failed", message: "User is not authenticated" });
        }
        const receiver = await User.findById(id);
        if (!receiver) {
            return res.status(400).json({ status: "failed", message: "Receiver not found" });
        }
        const uploadedFiles = [
            ...(req.files?.attachment || []),
            ...(req.files?.attachments || [])
        ];
        let attachmentUrls = [];
        if (uploadedFiles.length > 0) {
            try {
                attachmentUrls = await Promise.all(
                    uploadedFiles.map(async (file) => {
                        const result = await uploadAttachmentFromBuffer(file.buffer, file.originalname);
                        return {
                            url: `${result.secure_url}?name=${encodeURIComponent(file.originalname)}`,
                            name: file.originalname,
                            mimetype: file.mimetype
                        };
                    })
                );
            } catch (error) {
                console.error(error);
                return res.status(500).json({ status: "error", message: "Failed to upload attachment" });
            }
        }
            const newMessage = new Message({
                sender: userId,
                receiver: id,
                content,
                attachment: attachmentUrls
            });
            await newMessage.save();
            const populatedMessage = await newMessage.populate([
                { path: "sender", select: "username email" },
                { path: "receiver", select: "username email" }
            ]);

            const receiverSocketId = getReceiverSocketId(id);
            if (receiverSocketId) {
                io.to(receiverSocketId).emit("newMessage", populatedMessage);
            }

            res.status(201).json({ status: "success", data: populatedMessage });

    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Internal server error" });
    }
};

const getownchats = async (req, res) => {
    try {
        const userId = req.user._id;
        if (!userId) {
            return res.status(400).json({ status: "failed", message: "User is not authenticated" });
        }
        const chats = await Message.aggregate([
            { $match: { $or: [{ sender: userId }, { receiver: userId }] } },
            { $group: {
                type_of_other_user: {
                    $first: {
                        $cond: [
                            { $eq: ["$sender", userId] },
                            "receiver",
                            "sender"
                        ]
                    }
                },
                _id: {
                    $cond: [
                        { $eq: ["$sender", userId] },
                        "$receiver",
                        "$sender"
                    ]
                },
                lastMessage: {
                            $last: {
                                content: "$content",
                                attachment: "$attachment"
                                }
                            }
            }}
        ]);
        res.status(200).json({ status: "success", data: chats });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Internal server error" });
    }
};

module.exports = 
{ 
    getallcontacts,  
    getmessagebyuserid, 
    sendmessage,
    getownchats };