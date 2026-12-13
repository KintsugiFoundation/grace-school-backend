// controllers/staff.controller.js
import {
  getAllStaffService,
  getPublicStaffService,
  getStaffByIdService,
  createStaffService,
  updateStaffService,
  deleteStaffService,
} from "../models/staff.model.js";
import handleResponse from "../utils/handleResponse.js";

// Multipart forms send everything as text, so convert the types here.
const pickFields = (body) => {
  const data = {};
  ["name", "position", "email", "phone", "status"].forEach((key) => {
    if (body[key] !== undefined) data[key] = body[key];
  });
  if (body.showOnWebsite !== undefined) data.showOnWebsite = String(body.showOnWebsite) === "true";
  if (body.displayOrder !== undefined && body.displayOrder !== "") {
    const order = Number(body.displayOrder);
    if (!Number.isNaN(order)) data.displayOrder = order;
  }
  return data;
};

// Cloudinary storage exposes the hosted URL as file.path
const photoUrl = (req) => req.file?.path || "";

// Public endpoint (marketing site): management team only, no contact details
export const getPublicStaff = async (req, res, next) => {
  try {
    const staff = await getPublicStaffService();
    return handleResponse(res, 200, "Staff fetched", staff);
  } catch (error) {
    next(error);
  }
};

// Dashboard endpoints
export const getAllStaff = async (req, res, next) => {
  try {
    const staff = await getAllStaffService();
    return handleResponse(res, 200, "Staff fetched", staff);
  } catch (error) {
    next(error);
  }
};

export const createStaff = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    if (!data.name || !data.position) {
      return handleResponse(res, 400, "Name and position are required");
    }
    data.photo = photoUrl(req);

    const staff = await createStaffService(data);
    return handleResponse(res, 201, "Staff member created", staff);
  } catch (error) {
    next(error);
  }
};

export const updateStaff = async (req, res, next) => {
  try {
    const existing = await getStaffByIdService(req.params.id);
    if (!existing) return handleResponse(res, 404, "Staff member not found");

    const data = pickFields(req.body);

    // New file replaces the photo; explicit flag removes it; otherwise unchanged.
    const newPhoto = photoUrl(req);
    if (newPhoto) data.photo = newPhoto;
    else if (req.body.removePhoto === "true") data.photo = "";

    const staff = await updateStaffService(req.params.id, data);
    return handleResponse(res, 200, "Staff member updated", staff);
  } catch (error) {
    next(error);
  }
};

export const deleteStaff = async (req, res, next) => {
  try {
    const staff = await deleteStaffService(req.params.id);
    if (!staff) return handleResponse(res, 404, "Staff member not found");
    return handleResponse(res, 200, "Staff member deleted");
  } catch (error) {
    next(error);
  }
};