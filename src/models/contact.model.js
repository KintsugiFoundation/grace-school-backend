// models/contact.model.js
import Contact from "../data/createContactTable.js";

export const createContactService = async (contactData) => {
  try {
    const newContact = new Contact(contactData);
    await newContact.save();
    return newContact;
  } catch (error) {
    throw error;
  }
};

export const getAllContactsService = async () => {
  try {
    return await Contact.find().sort({ createdAt: -1 });
  } catch (error) {
    throw error;
  }
};

export const getContactByIdService = async (id) => {
  try {
    return await Contact.findById(id);
  } catch (error) {
    throw error;
  }
};

export const deleteContactService = async (id) => {
  try {
    return await Contact.findByIdAndDelete(id);
  } catch (error) {
    throw error;
  }
};

export const updateContactStatusService = async (id, status) => {
  return await Contact.findByIdAndUpdate(id, { status }, { new: true });
};