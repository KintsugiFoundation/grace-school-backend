import express from "express";
import {
  getPublicNews, getAllNews, createNews, updateNews, deleteNews,
} from "../controllers/news.controller.js";
import { verifyWorkspaceToken } from "../middlewares/authorization.js";
import newsUpload from "../configs/newsUpload.js"; 

const router = express.Router();

// Public route (marketing site - only published)
router.get("/public", getPublicNews);

// Dashboard routes (require scoped token). Auth runs before the upload.
router.get("/", verifyWorkspaceToken(["admin", "editor"]), getAllNews);
router.post("/", verifyWorkspaceToken(["admin", "editor"]), newsUpload, createNews);
router.patch("/:id", verifyWorkspaceToken(["admin", "editor"]), newsUpload, updateNews);
router.delete("/:id", verifyWorkspaceToken(["admin"]), deleteNews);

export default router;