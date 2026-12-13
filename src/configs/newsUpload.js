/**
 * newsUpload.js  (place next to multer.js, so ./cloudinary.js resolves)
 * Separate from the existing single-file `upload` so legacy routes are untouched.
 * Accepts 1 cover image + up to 20 gallery photos per request.
 */
import multer from "multer";
import { storage } from "./cloudinary.js";

const newsUpload = multer({
  storage,
  limits: {
    fileSize: 30 * 1024 * 1024,
    files: 21,
  },
}).fields([
  { name: "coverImage", maxCount: 1 },
  { name: "gallery", maxCount: 20 },
]);

export default newsUpload;
