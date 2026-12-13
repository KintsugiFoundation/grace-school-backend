/**
 * staffUpload.js  
 * One optional photo per request, in the form field "photo".
 */
import multer from "multer";
import { storage } from "./cloudinary.js";

const staffUpload = multer({
  storage,
  limits: { fileSize: 30 * 1024 * 1024, files: 1 },
}).single("photo");

export default staffUpload;