const {body,param}=require('express-validator');

const validateUserId = [
    param('id').isMongoId().withMessage('Invalid user ID')
];


const validateMessageContent = [
    body('content').trim().notEmpty().withMessage('Message content is required')
];

module.exports = {
    validateUserId,
    validateMessageContent
};