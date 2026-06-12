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