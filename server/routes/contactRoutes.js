const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
  submitContact,
  getContacts,
} = require("../controllers/contactController");

const contactValidation = [
  body("name").notEmpty().withMessage("Name is required").trim(),
  body("email")
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),
  body("message")
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ max: 1000 }),
];

router.post("/", contactValidation, submitContact);
router.get("/", getContacts);

module.exports = router;
