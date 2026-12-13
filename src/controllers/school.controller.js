// controllers/school.controller.js
import mongoose from "mongoose";
import {
  listClassesService, createClassService, updateClassService, deleteClassService,
  classExistsService, classHasStudentsService,
  listSubjectsService, createSubjectService, updateSubjectService, deleteSubjectService,
  listStudentsService, createStudentService, updateStudentService, deleteStudentService,
} from "../models/school.model.js";
import { allowedClassIds } from "../middlewares/schoolAccess.js";
import handleResponse from "../utils/handleResponse.js";

const isId = (value) => mongoose.isValidObjectId(value);
const text = (value) => (typeof value === "string" ? value.trim() : undefined);

// Keep only the fields we accept, and only the ones actually sent.
const pick = (body, keys) => {
  const data = {};
  keys.forEach((key) => {
    const value = text(body[key]);
    if (value !== undefined) data[key] = value;
  });
  return data;
};

/* ---------- Classes ---------- */
const classData = (body) => {
  const data = pick(body, ["name", "level", "room"]);
  if (body.teacherId !== undefined) data.teacher = isId(body.teacherId) ? body.teacherId : null;
  return data;
};

export const getClasses = async (req, res, next) => {
  try {
    const classes = await listClassesService(await allowedClassIds(req));
    return handleResponse(res, 200, "Classes fetched", classes);
  } catch (error) { next(error); }
};

export const createClass = async (req, res, next) => {
  try {
    const data = classData(req.body);
    if (!data.name) return handleResponse(res, 400, "Class name is required");
    return handleResponse(res, 201, "Class created", await createClassService(data));
  } catch (error) { next(error); }
};

export const updateClass = async (req, res, next) => {
  try {
    if (!isId(req.params.id)) return handleResponse(res, 404, "Class not found");
    const data = classData(req.body);
    if (data.name === "") return handleResponse(res, 400, "Class name is required");
    const updated = await updateClassService(req.params.id, data);
    if (!updated) return handleResponse(res, 404, "Class not found");
    return handleResponse(res, 200, "Class updated", updated);
  } catch (error) { next(error); }
};

export const deleteClass = async (req, res, next) => {
  try {
    if (!isId(req.params.id)) return handleResponse(res, 404, "Class not found");
    if (await classHasStudentsService(req.params.id)) {
      return handleResponse(res, 409, "This class still has students. Move or delete them first.");
    }
    const deleted = await deleteClassService(req.params.id);
    if (!deleted) return handleResponse(res, 404, "Class not found");
    return handleResponse(res, 200, "Class deleted");
  } catch (error) { next(error); }
};

/* ---------- Subjects ---------- */
export const getSubjects = async (req, res, next) => {
  try {
    return handleResponse(res, 200, "Subjects fetched", await listSubjectsService());
  } catch (error) { next(error); }
};

export const createSubject = async (req, res, next) => {
  try {
    const data = pick(req.body, ["name", "code"]);
    if (!data.name) return handleResponse(res, 400, "Subject name is required");
    return handleResponse(res, 201, "Subject created", await createSubjectService(data));
  } catch (error) { next(error); }
};

export const updateSubject = async (req, res, next) => {
  try {
    if (!isId(req.params.id)) return handleResponse(res, 404, "Subject not found");
    const data = pick(req.body, ["name", "code"]);
    if (data.name === "") return handleResponse(res, 400, "Subject name is required");
    const updated = await updateSubjectService(req.params.id, data);
    if (!updated) return handleResponse(res, 404, "Subject not found");
    return handleResponse(res, 200, "Subject updated", updated);
  } catch (error) { next(error); }
};

export const deleteSubject = async (req, res, next) => {
  try {
    if (!isId(req.params.id)) return handleResponse(res, 404, "Subject not found");
    const deleted = await deleteSubjectService(req.params.id);
    if (!deleted) return handleResponse(res, 404, "Subject not found");
    return handleResponse(res, 200, "Subject deleted");
  } catch (error) { next(error); }
};

/* ---------- Students (minors: dashboard only, never public) ---------- */
const studentData = (body) => {
  const data = pick(body, ["name", "guardianName", "guardianPhone"]);
  if (body.classId !== undefined) data.schoolClass = body.classId;
  return data;
};

export const getStudents = async (req, res, next) => {
  try {
    const students = await listStudentsService(await allowedClassIds(req));
    return handleResponse(res, 200, "Students fetched", students);
  } catch (error) { next(error); }
};

export const createStudent = async (req, res, next) => {
  try {
    const data = studentData(req.body);
    if (!data.name) return handleResponse(res, 400, "Student name is required");
    if (!isId(data.schoolClass) || !(await classExistsService(data.schoolClass))) {
      return handleResponse(res, 400, "Choose a valid class");
    }
    return handleResponse(res, 201, "Student created", await createStudentService(data));
  } catch (error) { next(error); }
};

export const updateStudent = async (req, res, next) => {
  try {
    if (!isId(req.params.id)) return handleResponse(res, 404, "Student not found");
    const data = studentData(req.body);
    if (data.name === "") return handleResponse(res, 400, "Student name is required");
    if (data.schoolClass !== undefined && (!isId(data.schoolClass) || !(await classExistsService(data.schoolClass)))) {
      return handleResponse(res, 400, "Choose a valid class");
    }
    const updated = await updateStudentService(req.params.id, data);
    if (!updated) return handleResponse(res, 404, "Student not found");
    return handleResponse(res, 200, "Student updated", updated);
  } catch (error) { next(error); }
};

export const deleteStudent = async (req, res, next) => {
  try {
    if (!isId(req.params.id)) return handleResponse(res, 404, "Student not found");
    const deleted = await deleteStudentService(req.params.id);
    if (!deleted) return handleResponse(res, 404, "Student not found");
    return handleResponse(res, 200, "Student deleted");
  } catch (error) { next(error); }
};