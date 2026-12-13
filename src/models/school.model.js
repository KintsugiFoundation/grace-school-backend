// models/school.model.js
import { SchoolClass, Subject, Student } from "../data/createSchoolTables.js";

/*  Classes  */
// classIds = null -> every class. An array -> only those (used to limit teachers).
export const listClassesService = (classIds = null) =>
  SchoolClass.find(classIds ? { _id: { $in: classIds } } : {})
    .populate("teacher", "name")
    .sort({ name: 1 });

export const createClassService = (data) => new SchoolClass(data).save();

export const updateClassService = (id, data) =>
  SchoolClass.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate("teacher", "name");

export const deleteClassService = (id) => SchoolClass.findByIdAndDelete(id);

export const classExistsService = (id) => SchoolClass.exists({ _id: id });

export const classHasStudentsService = (id) => Student.exists({ schoolClass: id });

// The classes a teacher (identified by their Staff record) is assigned to.
export const classIdsForTeacherService = async (staffId) =>
  (await SchoolClass.find({ teacher: staffId }).select("_id")).map((c) => c._id);

/*  Subjects  */
export const listSubjectsService = () => Subject.find({}).sort({ name: 1 });
export const createSubjectService = (data) => new Subject(data).save();
export const updateSubjectService = (id, data) =>
  Subject.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export const deleteSubjectService = (id) => Subject.findByIdAndDelete(id);

/*  Students  */
export const listStudentsService = (classIds = null) =>
  Student.find(classIds ? { schoolClass: { $in: classIds } } : {}).sort({ name: 1 });

export const createStudentService = (data) => new Student(data).save();
export const updateStudentService = (id, data) =>
  Student.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export const deleteStudentService = (id) => Student.findByIdAndDelete(id);