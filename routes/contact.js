const express = require("express");
const { isPaired } = require("../exports/isPaired");

const router = express.Router();

// Imports for checking user POSTS.
const { check, validationResult } = require("express-validator");

// Array of validations for user contact form POSTs.
const validations = [
  check("name")
    .trim()
    .isLength({ min: 2 })
    .escape()
    .withMessage("Name must be at least 2 characters long."),
  check("email")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("Valid email address required"),
  check("phoneNumber")
    .trim()
    .isMobilePhone()
    .withMessage("Valid phone number required"),
  check("message")
    .trim()
    .isLength({ min: 5 })
    .custom(isPaired) // Custom validation
    .withMessage(
      "Message must be at least 5 characters long. And have proper bracketing (a proper closing & opening bracket order)[]{}",
    ),
];

module.exports = (params) => {
  const { _contactService } = params;

  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.contact ? req.session.contact.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.contact ? req.session.contact.message : false;

      return res.render("layout/index", {
        pageTitle: "Contact",
        template: "contact",
        errors,
        message,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/", validations, async (req, res, next) => {
    try {
      req.session.contact = {};

      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        console.log("Failed Post");

        req.session.contact = {
          errors: errors.array(),
        };
        return res.redirect("/contact");
      } else {
        const { name, email, phoneNumber, message } = req.body;

        console.log("Success Post");

        _contactService.sendContactForm({ name, email, phoneNumber, message });

        req.session.contact = {
          message: "Received contact form!",
        };

        return res.redirect("/contact");
      }
    } catch (err) {
      console.log(err);
      next(err);
    }
  });

  return router;
};
