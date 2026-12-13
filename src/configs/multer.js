/** 
 * multer.js
 * Multer configuration for file uploads
 * supports images and content up to 30MB
 */
import multer from "multer";
import { storage } from "./cloudinary.js";

const upload = multer({
  storage,
  limits: {
    fileSize: 30 * 1024 * 1024,
    files: 1,
  },
});

export default upload;