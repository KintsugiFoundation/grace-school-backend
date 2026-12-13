// middlewares/schoolAccess.js
// Decides which classes the signed-in person may see.
//   admin / org_admin -> everything
//   teacher           -> only classes where they are the class teacher
import Staff from "../data/createStaffTable.js";
import { classIdsForTeacherService } from "../models/school.model.js";

// verifyWorkspaceToken sets req.user = { id, workspace, role, email }.
// `email` comes from the token's `email` claim, which the token-issuing endpoint must include.
const currentUser = (req) => req.user ?? {};

const roleOf = (req) => String(currentUser(req).role ?? "").toLowerCase();

export const isFullAccess = (req) => ["admin", "org_admin"].includes(roleOf(req));

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// A teacher is matched to their Staff record by email address.
const teacherStaffId = async (req) => {
  const email = String(currentUser(req).email ?? "").trim();
  if (!email) return null;
  const staff = await Staff.findOne({ email: new RegExp(`^${escapeRegex(email)}$`, "i") }).select("_id");
  return staff?._id ?? null;
};

// null = no limit. An array = only these class ids (empty array = no classes at all).
// If a teacher cannot be identified they get nothing, never everything.
export const allowedClassIds = async (req) => {
  if (isFullAccess(req)) return null;
  const staffId = await teacherStaffId(req);
  return staffId ? await classIdsForTeacherService(staffId) : [];
};