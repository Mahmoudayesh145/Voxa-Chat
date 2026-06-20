const jwt = require('jsonwebtoken');
const  User  = require('../models/user_model.js');


const protectRoute = async (req, res, next) => {
    const token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({
            status: "failed",
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found"
            });
        }
        if (user.isBlocked) {
            res.clearCookie("jwt", {
                httpOnly: true,
                sameSite: "strict",
                secure: process.env.NODE_ENV !== "development",
            });
            return res.status(403).json({
                status: "failed",
                action: "BLOCKED",
                message: "You are blocked or unauthorized"
            });
        }
        req.user = user;
        next();
    } catch (error) {
            return res.status(401).json({
                status: "failed",
                message: "Invalid token"
            });
        }
};
module.exports = { protectRoute };