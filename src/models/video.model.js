// models/video.model.js
import Video from "../data/createVideoTable.js";

export const getAllVideosService = async () => {
  return await Video.find({}).sort({ createdAt: -1 });
};

export const createVideoService = async (data) => {
  const video = new Video(data);
  return await video.save();
};

export const updateVideoService = async (id, data) => {
  return await Video.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteVideoService = async (id) => {
  return await Video.findByIdAndDelete(id);
};