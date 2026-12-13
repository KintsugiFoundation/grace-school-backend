
import fs from "node:fs/promises";
import path from "node:path";

import {
  createGalleryService,
  deleteGalleryService,
  getAllCategoriesWithGalleriesService,
  getAllGalleriesService,
  getGalleryByIdService,
  getPublicGalleriesService,
  updateGalleryService,
} from "../models/gallery.model.js";

import handleResponse from "../utils/handleResponse.js";

const removeUploadedFile = async (filePath) => {
  if (!filePath) return;

  try {
    await fs.unlink(path.resolve(filePath));
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Gallery file cleanup failed:", error.message);
    }
  }
};

export const getPublicGallery = async (req, res, next) => {
  try {
    const images = await getPublicGalleriesService();

    return handleResponse(
      res,
      200,
      "Gallery fetched successfully",
      images
    );
  } catch (error) {
    next(error);
  }
};

export const createGallery = async (req, res, next) => {
  try {
    const { categoryId } = req.body;

    if (!req.file) {
      return handleResponse(res, 400, "Gallery image is required");
    }

    if (!categoryId) {
      await removeUploadedFile(req.file.path);

      return handleResponse(res, 400, "Category ID is required");
    }

    const gallery = await createGalleryService(
      categoryId,
      req.file.path
    );

    return handleResponse(
      res,
      201,
      "Gallery successfully created",
      gallery
    );
  } catch (error) {
    await removeUploadedFile(req.file?.path);
    next(error);
  }
};

export const getAllGalleries = async (req, res, next) => {
  try {
    const galleries = await getAllGalleriesService();

    return handleResponse(
      res,
      200,
      "Galleries fetched successfully",
      galleries || []
    );
  } catch (error) {
    next(error);
  }
};

export const getCategoriesWithGalleries = async (req, res, next) => {
  try {
    const categories = await getAllCategoriesWithGalleriesService();

    return handleResponse(
      res,
      200,
      "Categories fetched successfully",
      categories || []
    );
  } catch (error) {
    next(error);
  }
};

export const getGalleryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const gallery = await getGalleryByIdService(id);

    if (!gallery) {
      return handleResponse(res, 404, "Gallery not found");
    }

    return handleResponse(
      res,
      200,
      "Gallery fetched successfully",
      gallery
    );
  } catch (error) {
    next(error);
  }
};

export const updateGallery = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { categoryId } = req.body;

    if (!categoryId) {
      await removeUploadedFile(req.file?.path);

      return handleResponse(res, 400, "Category ID is required");
    }

    const existingGallery = await getGalleryByIdService(id);

    if (!existingGallery) {
      await removeUploadedFile(req.file?.path);

      return handleResponse(res, 404, "Gallery not found");
    }

    const updatedGallery = await updateGalleryService(
      categoryId,
      req.file?.path,
      id
    );

    if (req.file && existingGallery.gallery) {
      await removeUploadedFile(existingGallery.gallery);
    }

    return handleResponse(
      res,
      200,
      "Gallery updated successfully",
      updatedGallery
    );
  } catch (error) {
    await removeUploadedFile(req.file?.path);
    next(error);
  }
};

export const deleteGallery = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deletedGallery = await deleteGalleryService(id);

    if (!deletedGallery) {
      return handleResponse(res, 404, "Gallery not found");
    }

    await removeUploadedFile(deletedGallery.gallery);

    return handleResponse(
      res,
      200,
      "Gallery deleted successfully",
      deletedGallery
    );
  } catch (error) {
    next(error);
  }
};