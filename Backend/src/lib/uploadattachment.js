const { cloudinary } = require('../lib/cloudinary.js') ;
const streamifier = require("streamifier");

const uploadAttachmentFromBuffer = (fileBuffer, originalName) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
        {
            folder: "chat-app/attachments", 
            resource_type: "auto",
            use_filename: true,
            unique_filename: false,
            filename_override: originalName || `attachment_${Date.now()}`
        },
        (error, result) => {
            if (result) resolve(result);
            else reject(error);
        }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
    });
};

module.exports = { uploadAttachmentFromBuffer };