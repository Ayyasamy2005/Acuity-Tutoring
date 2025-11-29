// controllers/contact.controller.js
import Contact from "../models/contact.model.js";

export const submitContactForm = async (req, res) => {
  try {
    const { name, email,phone, message } = req.body;
    const newContact = new Contact({ name, email,phone, message });
    await newContact.save();
    res.status(200).json({ message:"Success"});
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};
