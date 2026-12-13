// routes/school.route.js
import express from "express";
import { verifyWorkspaceToken } from "../middlewares/authorization.js";
import {
  getClasses, createClass, updateClass, deleteClass,
  getSubjects, createSubject, updateSubject, deleteSubject,
  getStudents, createStudent, updateStudent, deleteStudent,
} from "../controllers/school.controller.js";

const router = express.Router();

// Everything here is private (dashboard only). There is deliberately NO /public route.
const read = verifyWorkspaceToken(["admin", "org_admin", "teacher"]); // teachers: own classes only
const write = verifyWorkspaceToken(["admin", "org_admin"]);

router.get("/classes", read, getClasses);
router.post("/classes", write, createClass);
router.patch("/classes/:id", write, updateClass);
router.delete("/classes/:id", write, deleteClass);

router.get("/subjects", read, getSubjects);
router.post("/subjects", write, createSubject);
router.patch("/subjects/:id", write, updateSubject);
router.delete("/subjects/:id", write, deleteSubject);

router.get("/students", read, getStudents);
router.post("/students", write, createStudent);
router.patch("/students/:id", write, updateStudent);
router.delete("/students/:id", write, deleteStudent);

export default router;