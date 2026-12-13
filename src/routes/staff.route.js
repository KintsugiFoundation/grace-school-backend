// routes/staff.route.js
import express from "express";
import {
  getPublicStaff, getAllStaff, createStaff, updateStaff, deleteStaff,
} from "../controllers/staff.controller.js";
import { verifyWorkspaceToken } from "../middlewares/authorization.js";
import staffUpload from "../configs/staffUpload.js"; 

const router = express.Router();

// Public route (marketing site): management team only
router.get("/public", getPublicStaff);

// Dashboard routes. Auth runs before the upload.
router.get("/", verifyWorkspaceToken(["admin", "editor"]), getAllStaff);
router.post("/", verifyWorkspaceToken(["admin", "editor"]), staffUpload, createStaff);
router.patch("/:id", verifyWorkspaceToken(["admin", "editor"]), staffUpload, updateStaff);
router.delete("/:id", verifyWorkspaceToken(["admin"]), deleteStaff);

export default router;