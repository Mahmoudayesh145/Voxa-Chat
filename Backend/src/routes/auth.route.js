const express = require('express');
const { body } = require('express-validator');
const { signup, login, logout } = require('../controllers/auth.controller.js');
const router = express.Router();


router.post(
    "/signup",
    [
        body("username")
            .notEmpty()
            .withMessage("Username is required")
            .isLength({ min: 3 })
            .withMessage("Username must be at least 3 characters"),

        body("email")
            .isEmail()
            .withMessage("Please enter a valid email"),

        body("password")
            .isLength({ min: 6 })
            .withMessage("Password must be at least 6 characters"),
    ],
    signup
);

router.post(
    '/login',
    [
        body("email")
        .isEmail()
        .withMessage("Please enter a valid email"), 
        body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters")
    ],
    login
);

router.post('/logout', logout);


module.exports = router;