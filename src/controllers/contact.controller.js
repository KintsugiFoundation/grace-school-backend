// controllers/contact.controller.js
import { 
  createContactService,
  getAllContactsService,
  getContactByIdService,
  updateContactStatusService,
  deleteContactService,
} from "../models/contact.model.js";
import transporter from "../configs/mailer.js";
import handleResponse from "../utils/handleResponse.js";

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

/*  Public: submit a contact form  */
export const createContactController = async (req, res, next) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !name.trim()) {
      return handleResponse(res, 400, "Name is required");
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return handleResponse(res, 400, "A valid email is required");
    }
    if (!message || message.trim().length < 10) {
      return handleResponse(res, 400, "Message must be at least 10 characters");
    }
    if (message.length > 500) {
      return handleResponse(res, 400, "Message must be less than 500 characters");
    }
    if (/(https?:\/\/|www\.)/i.test(message)) {
      return handleResponse(res, 400, "Links are not allowed in the message");
    }

    const newContact = await createContactService(req.body);

    try {
      await transporter.sendMail({
        from: `"Grace School" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        replyTo: newContact.email,
        subject: "Grace School Contact Form Submission",
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(newContact.name)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(newContact.phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(newContact.email)}</p>
          <p><strong>Message:</strong> ${escapeHtml(newContact.message)}</p>
          <p><strong>Submitted At:</strong> ${escapeHtml(
            newContact.createdAt ? newContact.createdAt.toISOString() : new Date().toISOString()
          )}</p>
        `,
      });
    } catch (emailError) {
      console.error("[contact] Notification email failed:", emailError.message);
    }

    return handleResponse(res, 201, "Message sent successfully", newContact);
  } catch (error) {
    next(error);
  }
};

/*  Dashboard: list all contacts  */
// grace-school-backend/controllers/contact.controller.js
export const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await getAllContactsService();
    return handleResponse(res, 200, "Contacts fetched successfully", contacts);
  } catch (error) {
    next(error);
  }
};

/*  Dashboard: single contact  */
export const getContactById = async (req, res, next) => {
  try {
    const contact = await getContactByIdService(req.params.id);
    if (!contact) {
      return handleResponse(res, 404, "Contact not found");
    }
    return handleResponse(res, 200, "Contact fetched successfully", contact);
  } catch (error) {
    next(error);
  }
};

/*  Dashboard: delete contact  */
export const deleteContact = async (req, res, next) => {
  try {
    const contact = await getContactByIdService(req.params.id);
    if (!contact) {
      return handleResponse(res, 404, "Contact not found");
    }
    await deleteContactService(req.params.id);
    return handleResponse(res, 200, "Contact deleted successfully");
  } catch (error) {
    next(error);
  }
};

export const updateContactStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["new", "read", "replied", "spam"].includes(status)) {
      return handleResponse(res, 400, "Invalid status.");
    }
    const contact = await updateContactStatusService(req.params.id, status);
    if (!contact) return handleResponse(res, 404, "Contact not found");
    return handleResponse(res, 200, "Status updated", contact);
  } catch (error) {
    next(error);
  }
};