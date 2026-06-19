const express = require('express');
const multer = require('multer');
const { signup, login, logout, update_profile, update_avatar, authenticate_check, get_user_info, get_user_info_by_id } = require('../controllers/auth.controller.js');
const { protectRoute } = require('../middleware/protect_route.js');
const { signupValidators, loginValidators, updateProfileValidators } = require('../validators/auth_validators.js');
const { arjectMiddleware } = require('../middleware/arject_middleware.js');
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(arjectMiddleware);

router.get(
    '/check-auth',
    protectRoute,
    authenticate_check
);

router.get(
    '/get_user_info',
    protectRoute,
    get_user_info
);

router.get(
    '/get_user_info_by_id/:id',
    protectRoute,
    get_user_info_by_id
);

router.post(
    "/signup",
    upload.single('avatar'),
    signupValidators,
    signup
);

router.post(
    '/login',
    loginValidators,
    login
);


router.post(
    '/logout', 
    logout
);

router.patch(
    '/update-profile', 
    protectRoute, 
    updateProfileValidators, 
    update_profile
);

router.patch(
    '/update-avatar', 
    protectRoute, 
    upload.single('avatar'),
    update_avatar
);



module.exports = router;