const express = require("express");
const jwt = require("jsonwebtoken");
const {
    adminLogin,
    adminLogout,
    getAllUsers,
    blockUser,
    deleteUser,
    checkAdminAuth
} = require("../controllers/admin.controller.js");

const router = express.Router();

// Middleware to protect admin routes
const protectAdminRoute = (req, res, next) => {
    const token = req.cookies.adminJwt;
    if (!token) {
        return res.status(401).json({ status: "failed", message: "Unauthorized admin" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "admin") {
            return res.status(403).json({ status: "failed", message: "Forbidden" });
        }
        next();
    } catch (error) {
        return res.status(401).json({ status: "failed", message: "Invalid admin token" });
    }
};

router.post("/login", adminLogin);
router.post("/logout", adminLogout);
router.get("/check-auth", protectAdminRoute, checkAdminAuth);
router.get("/users", protectAdminRoute, getAllUsers);
router.patch("/block/:id", protectAdminRoute, blockUser);
router.delete("/delete/:id", protectAdminRoute, deleteUser);

module.exports = router;
