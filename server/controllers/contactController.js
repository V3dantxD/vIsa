const Contact = require("../models/Contact");
const { validationResult } = require("express-validator");

// @desc   Submit contact form
// @route  POST /api/contact
// @access Public
const submitContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, phone, visaType, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      phone,
      visaType,
      message,
    });

    res.status(201).json({
      success: true,
      message:
        "Your inquiry has been submitted successfully. We will contact you shortly.",
      data: contact,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get all contacts (admin)
// @route  GET /api/contact
// @access Private (no auth for simplicity)
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res
      .status(200)
      .json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { submitContact, getContacts };
