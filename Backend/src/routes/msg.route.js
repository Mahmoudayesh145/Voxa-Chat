const express = require('express');
const { protectRoute } = require('../middleware/protect_route.js');
const { getallcontacts ,getmessagebyuserid , sendmessage , getownchats} = require('../controllers/msg.controller.js');
const { validateUserId, validateMessageContent } = require('../validators/msg_validators.js');
const { arjectMiddleware } = require('../middleware/arject_middleware.js');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });
const dotenv = require('dotenv');
dotenv.config();

const router = express.Router();
router.use(protectRoute);
router.use(arjectMiddleware);

router.get(
    '/contacts',  
    getallcontacts
);

router.get(
    '/chats',
    getownchats
);


router.get(
    '/:id',
    validateUserId, 
    getmessagebyuserid
);


router.post(
    '/send/:id',
    validateUserId,
    upload.fields([
        { name: 'attachment', maxCount: process.env.MIN_ATTACHMENT },
        { name: 'attachments', maxCount: process.env.MAX_ATTACHMENT }
    ]),
    validateMessageContent,
    sendmessage
);







module.exports = router;