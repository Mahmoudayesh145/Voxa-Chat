const {body}=require('express-validator');

const signupValidators = [
    body("username").isLength({ min: 3, max: 30 }).withMessage("Username must be between 3 and 30 characters"),
    body("email").isEmail().withMessage("Please provide a valid email"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
];

const loginValidators = [
    body("email").isEmail().withMessage("Please provide a valid email"),
    body("password").notEmpty().withMessage("Password is required")
];

const updateProfileValidators = [
    body("username").optional().isLength({ min: 3, max: 30 }).withMessage("Username must be between 3 and 30 characters"),
    body("email").optional().isEmail().withMessage("Please provide a valid email"),
    body("password").optional().isLength({ min: 6 }).withMessage("Password must be at least 6 characters long")
];

module.exports = {
    signupValidators,
    loginValidators,
    updateProfileValidators
};