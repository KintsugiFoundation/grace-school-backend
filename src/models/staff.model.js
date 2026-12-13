// models/staff.model.js
import Staff from "../data/createStaffTable.js";

export const getAllStaffService = async () => {
  return await Staff.find({}).sort({ displayOrder: 1, name: 1 });
};

// Public: ONLY name, position, photo and order. Never email or phone.
export const getPublicStaffService = async () => {
  return await Staff.find({ showOnWebsite: true })
    .select("name position photo displayOrder")
    .sort({ displayOrder: 1, name: 1 });
};

export const getStaffByIdService = async (id) => {
  return await Staff.findById(id);
};

export const createStaffService = async (data) => {
  const staff = new Staff(data);
  return await staff.save();
};

export const updateStaffService = async (id, data) => {
  return await Staff.findByIdAndUpdate(id, data, { new: true, runValidators: true });
};

export const deleteStaffService = async (id) => {
  return await Staff.findByIdAndDelete(id);
};