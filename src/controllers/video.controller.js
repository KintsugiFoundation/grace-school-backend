// controllers/video.controller.js
import {
  getAllVideosService,
  createVideoService,
  updateVideoService,
  deleteVideoService,
} from "../models/video.model.js";
import handleResponse from "../utils/handleResponse.js";

// Only these fields can be written from the request body.
const pickFields = ({ title, url, description }) => {
  const data = {};
  if (title !== undefined) data.title = title;
  if (url !== undefined) data.url = url;
  if (description !== undefined) data.description = description;
  return data;
};

const isHttpUrl = (value) => {
  try {
    const { protocol } = new URL(String(value).trim());
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
};

// Public endpoint (marketing site)
export const getPublicVideos = async (req, res, next) => {
  try {
    const videos = await getAllVideosService();
    return handleResponse(res, 200, "Videos fetched", videos);
  } catch (error) {
    next(error);
  }
};

// Dashboard endpoints
export const getAllVideos = async (req, res, next) => {
  try {
    const videos = await getAllVideosService();
    return handleResponse(res, 200, "Videos fetched", videos);
  } catch (error) {
    next(error);
  }
};

export const createVideo = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    if (!data.title || !data.url) {
      return handleResponse(res, 400, "Title and video link are required");
    }
    if (!isHttpUrl(data.url)) {
      return handleResponse(res, 400, "Video link must start with http:// or https://");
    }
    const video = await createVideoService(data);
    return handleResponse(res, 201, "Video created", video);
  } catch (error) {
    next(error);
  }
};

export const updateVideo = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    if (data.url !== undefined && !isHttpUrl(data.url)) {
      return handleResponse(res, 400, "Video link must start with http:// or https://");
    }
    const video = await updateVideoService(req.params.id, data);
    if (!video) return handleResponse(res, 404, "Video not found");
    return handleResponse(res, 200, "Video updated", video);
  } catch (error) {
    next(error);
  }
};

export const deleteVideo = async (req, res, next) => {
  try {
    const video = await deleteVideoService(req.params.id);
    if (!video) return handleResponse(res, 404, "Video not found");
    return handleResponse(res, 200, "Video deleted");
  } catch (error) {
    next(error);
  }
};