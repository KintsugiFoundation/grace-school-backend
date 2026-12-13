import express from "express";
import { createContactController, getAllContacts, getContactById, updateContactStatus, deleteContact} from "../controllers/contact.controller.js";
import verifyTurnstile from "../middlewares/verifyTurnstile.js";
import { submissionLimiter, emailLimiter } from "../middlewares/rateLimit.js";
import { verifyWorkspaceToken } from '../middlewares/authorization.js';

const router = express.Router();

router.post(
  '/',
  submissionLimiter,
  emailLimiter,
  verifyTurnstile,
  createContactController
);

router.get('/', verifyWorkspaceToken(['admin', 'editor']), getAllContacts); // dashboard
router.get('/:id', verifyWorkspaceToken(['admin']), getContactById);
router.patch("/:id/status", verifyWorkspaceToken(["admin", "editor"]), updateContactStatus);
router.delete('/:id', verifyWorkspaceToken(['admin']), deleteContact);

export default router;