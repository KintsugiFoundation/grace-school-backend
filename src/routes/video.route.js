// routes/video.route.js
import express from "express";
import {
  getPublicVideos, getAllVideos, createVideo, updateVideo, deleteVideo,
} from "../controllers/video.controller.js";
import { verifyWorkspaceToken } from "../middlewares/authorization.js";

const router = express.Router();

// Public route (marketing site)
router.get("/public", getPublicVideos);

// Dashboard routes (require scoped token)
router.get("/", verifyWorkspaceToken(["admin", "editor"]), getAllVideos);
router.post("/", verifyWorkspaceToken(["admin", "editor"]), createVideo);
router.patch("/:id", verifyWorkspaceToken(["admin", "editor"]), updateVideo);
router.delete("/:id", verifyWorkspaceToken(["admin"]), deleteVideo);

export default router;