const {body,param}=require('express-validator');

const validateUserId = [
    param('id').isMongoId().withMessage('Invalid user ID')
];


const validateMessageContent = [
    body('content').custom((value, { req }) => {
        const hasContent = typeof value === 'string' && value.trim().length > 0;
        const hasAttachment = Boolean(req.files?.attachment?.length || req.files?.attachments?.length);

        if (!hasContent && !hasAttachment) {
            throw new Error('Message content or attachment is required');
        }

        return true;
    })
];

module.exports = {
    validateUserId,
    validateMessageContent
};