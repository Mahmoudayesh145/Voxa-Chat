const { cloudinary } = require('../lib/cloudinary.js') ;
const streamifier = require("streamifier");

const uploadFromBuffer = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "chat-app/avatars",
        public_id: `avatar_${Date.now()}`,
        overwrite: true,
        transformation: [
          { width: 200, height: 200, crop: "fill" }
        ]
      },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};
module.exports = {uploadFromBuffer};