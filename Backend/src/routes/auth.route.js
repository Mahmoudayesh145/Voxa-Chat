const express = require('express');
const multer = require('multer');
const { signup, login, logout , update_profile,update_avatar } = require('../controllers/auth.controller.js');
const { protectRoute } = require('../middleware/protect_route.js');
const { signupValidators, loginValidators, updateProfileValidators } = require('../validators/auth_validators.js');
const { arjectMiddleware } = require('../middleware/arject_middleware.js');
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(arjectMiddleware);
//test route for arject
router.get('/test-arject', (req, res) => {
    res.json({ message: "Request passed through Arcjet middleware successfully" });
});

router.post(
    "/signup",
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