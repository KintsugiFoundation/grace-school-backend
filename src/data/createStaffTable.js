// data/createStaffTable.js  
import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    status: { type: String, enum: ["active", "on-leave"], default: "active" },
    photo: { type: String, default: "" },
    // Only staff with showOnWebsite = true appear on the public Management Team.
    showOnWebsite: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Staff = mongoose.model("Staff", staffSchema);

export default Staff;