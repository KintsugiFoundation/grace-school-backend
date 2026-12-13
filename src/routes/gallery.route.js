
import express from "express";

import {
  createGallery,
  deleteGallery,
  getAllGalleries,
  getCategoriesWithGalleries,
  getGalleryById,
  updateGallery,
  getPublicGallery,
} from "../controllers/gallery.controller.js";

import upload from "../configs/multer.js";
import { verifyWorkspaceToken } from "../middlewares/authorization.js";

const router = express.Router();

// Public website.
router.get("/public", getPublicGallery);

// Authenticated dashboard.
router.get(
  "/",
  verifyWorkspaceToken(["admin", "editor"]),
  getAllGalleries
);

router.get(
  "/categories-with-galleries",
  verifyWorkspaceToken(["admin", "editor"]),
  getCategoriesWithGalleries
);

router.get(
  "/get-gallery/:id",
  verifyWorkspaceToken(["admin", "editor"]),
  getGalleryById
);

// Gallery management.
router.post(
  "/create-gallery",
  verifyWorkspaceToken(["admin", "editor"]),
  upload.single("gallery"),
  createGallery
);

router.patch(
  "/update-gallery/:id",
  verifyWorkspaceToken(["admin", "editor"]),
  upload.single("gallery"),
  updateGallery
);

router.delete(
  "/delete-gallery/:id",
  verifyWorkspaceToken(["admin", "editor"]),
  deleteGallery
);

export default router;
