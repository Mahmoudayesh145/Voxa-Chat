
const { validationResult } = require("express-validator");
const { generateToken } = require("../lib/utils.js") ;
const { sendWelcomeEmail } = require('../emails/email_Handlers.js') ;
const { cloudinary } = require('../lib/cloudinary.js') ;
const { uploadFromBuffer } = require('../lib/uploadFromBuffer.js') ;
const bcrypt = require("bcrypt");
const User = require("../models/user_model.js");


const signup = async (req, res) => {
    try {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: "failed",
            errors: errors.array(),
        });
    }

    const { username, email, password, uploadAvatar } = req.body;
    const shouldUploadAvatar = uploadAvatar === true || uploadAvatar === "true";

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({
            status: "failed",
            message: "User already exists",
        });
    }

    let uploadResult = null;
    if (shouldUploadAvatar) {
        if (!req.file) {
            return res.status(400).json({
                status: "failed",
                message: "Avatar file is required when uploadAvatar is true"
            });
        }

        try {
            uploadResult = await uploadFromBuffer(req.file.buffer);
        } catch (error) {
            console.error("Error uploading avatar:", error);
            return res.status(500).json({
                status: "failed",
                message: "Error uploading avatar"
            });
        }
    }

    // Create new user
    const user = new User({ username, email, password: hashedPassword ,avatar: uploadResult?.secure_url || process.env.DEFAULT_AVATAR_URL });
    generateToken(user._id, res) ;
    await user.save();


    res.status(201).json({
        status: "success",
        data: {
            username,
            email
        }
    });
    try {
        const welcomeurl = `${process.env.CLIENT_URL}/welcome` ;
        await sendWelcomeEmail(email, username, welcomeurl) ;
    } catch (emailError) {
        console.error("Error sending welcome email:", emailError);
    }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error",
        });
    }
};

const login = async (req, res) => {
    try {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: "failed",
            errors: errors.array(),
        });
    }

    const {  email, password } = req.body;
    
    // Prevent admin from using normal login route
    if (email === process.env.ADMIN_EMAIL) {
        return res.status(403).json({
            status: "failed",
            message: "Admin accounts must log in at /admin"
        });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({
            status: "failed",
            message: "Email not found"
        });
    }
    // Check if password is correct
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({
            status: "failed",
            message: "Wrong password"
        });
    }

    // Generate token
    generateToken(user._id, res);

    res.status(200).json({
        status: "success",
        data: {
            email,
            password
        }
    });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error",
        });
    }
}

const logout = async (req, res) => {
    try {
        res.clearCookie("jwt", {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "development" ? false : true, 
        }); 
        res.status(200).json({
            status: "success",
            message: "Logged out successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
}

const upload_avatar = async (req, res) => {
try {
        const user = await User.findById(req.user._id) ;
        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found"
            });
        }

        const avatarFromFile = req.file
            ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
            : null;
        const avatar = avatarFromFile || req.body.avatar;

        if (!avatar) {
            return res.status(400).json({
                status: "failed",
                message: "Avatar file or avatar URL is required"
            });
        }
        const uploadResult = req.file
        ? await uploadFromBuffer(req.file.buffer)
        : await cloudinary.uploader.upload(req.body.avatar);
        user.avatar = uploadResult.secure_url ;
        await user.save();

        res.status(200).json({
            status: "success",
            data: {
                avatar: user.avatar
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
}

const update_profile = async (req, res) => {
    const error= validationResult(req) ;
    if (!error.isEmpty()) {
        return res.status(400).json({
            status: "failed",
            errors: error.array()
        }) ;
    }
    const { username, password, oldPassword, email} = req.body ;
    try {
        const user = await User.findById(req.user._id) ;
        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found"
            });
        }
        if(username !== undefined)
            user.username = username;
        if(email !== undefined)
        {
            const existingUser = await User.findOne({ email });
            if (existingUser && existingUser._id.toString() !== user._id.toString()) {
                return res.status(400).json({
                    status: "failed",
                    message: "Email already in use"
                });
            }    
            user.email = email;
        }
        if(password !== undefined && password !== "")
        {
            // Verify old password
            if (!oldPassword) {
                return res.status(400).json({
                    status: "failed",
                    message: "Current password is required to set a new password."
                });
            }
            const isMatch = await bcrypt.compare(oldPassword, user.password);
            if (!isMatch) {
                return res.status(400).json({
                    status: "failed",
                    message: "Incorrect current password."
                });
            }

            const saltRounds = 10;
            user.password = await bcrypt.hash(password, saltRounds);
        }
        await user.save();

        res.status(200).json({
            status: "success",
            data: {
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
}

const update_avatar = async (req, res) => {
    try {
        const user = await User.findById(req.user._id) ;
        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found"
            });
        }

        const avatarFromFile = req.file
            ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
            : null;
        const avatar = avatarFromFile || req.body.avatar;

        if (!avatar) {
            return res.status(400).json({
                status: "failed",
                message: "Avatar file or avatar URL is required"
            });
        }
        const uploadResult = req.file
        ? await uploadFromBuffer(req.file.buffer)
        : await cloudinary.uploader.upload(req.body.avatar);
        user.avatar = uploadResult.secure_url ;
        await user.save();

        res.status(200).json({
            status: "success",
            data: {
                avatar: user.avatar
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
}

const authenticate_check = async (req, res) => {
    try {
        const user = await User.findById(req.user._id) ;
        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found"
            });
        }
        res.status(200).json({
            status: "success",
            data: {
                user: {
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    avatar: user.avatar
                }
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
}

const get_user_info = async (req, res) => {
    try {
        const user = await User.findById(req.user._id) ;
        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found"
            });
        }
        res.status(200).json({
            status: "success",
            data: {
                _id: user._id,
                username: user.username,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
}

const get_user_info_by_id = async (req, res) => {
    try {
        const user = await User.findById(req.params.id) ;
        if (!user) {
            return res.status(404).json({
                status: "failed",
                message: "User not found"
            });
        }
        res.status(200).json({
            status: "success",
            data: {
                _id: user._id,
                username: user.username,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Server error"
        });
    }
}




module.exports = {
    signup,
    login,
    logout,
    upload_avatar,
    update_profile,
    update_avatar,
    authenticate_check,
    get_user_info,
    get_user_info_by_id
};