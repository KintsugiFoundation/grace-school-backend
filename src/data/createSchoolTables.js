// data/createSchoolTables.js  
import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    level: { type: String, default: "", trim: true },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Staff", default: null },
    room: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const subjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    schoolClass: { type: mongoose.Schema.Types.ObjectId, ref: "SchoolClass", required: true, index: true },
    guardianName: { type: String, default: "", trim: true },
    guardianPhone: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export const SchoolClass = mongoose.model("SchoolClass", classSchema);
export const Subject = mongoose.model("Subject", subjectSchema);
export const Student = mongoose.model("Student", studentSchema);