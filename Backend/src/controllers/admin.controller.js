const jwt = require("jsonwebtoken");
const User = require("../models/user_model.js");

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, { expiresIn: "7d" });
            
            res.cookie("adminJwt", token, {
                httpOnly: true,
                sameSite: "strict",
                secure: process.env.NODE_ENV !== "development",
                maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
            });

            return res.status(200).json({
                status: "success",
                message: "Admin logged in successfully",
                data: { role: "admin" }
            });
        } else {
            return res.status(401).json({
                status: "failed",
                message: "Invalid admin credentials"
            });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Server error" });
    }
};

const adminLogout = async (req, res) => {
    try {
        res.clearCookie("adminJwt", {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV !== "development",
        });
        res.status(200).json({
            status: "success",
            message: "Admin logged out successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Server error" });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.status(200).json({
            status: "success",
            data: users
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Server error" });
    }
};

const blockUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ status: "failed", message: "User not found" });
        }
        
        user.isBlocked = !user.isBlocked;
        await user.save();
        
        res.status(200).json({
            status: "success",
            message: `User ${user.isBlocked ? 'blocked' : 'unblocked'} successfully`,
            data: user
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Server error" });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const Message = require("../models/message_model.js");
        
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ status: "failed", message: "User not found" });
        }
        
        // Delete all messages where this user was sender or receiver
        await Message.deleteMany({ $or: [{ sender: id }, { receiver: id }] });
        
        res.status(200).json({
            status: "success",
            message: "User and their messages deleted successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Server error" });
    }
};

const checkAdminAuth = async (req, res) => {
    res.status(200).json({
        status: "success",
        data: { role: "admin" }
    });
};

module.exports = {
    adminLogin,
    adminLogout,
    getAllUsers,
    blockUser,
    deleteUser,
    checkAdminAuth
};
