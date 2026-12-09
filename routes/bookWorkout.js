const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const workoutValidation = [
  body("firstname")
    .trim()
    .notEmpty()
    .withMessage("First name is required.")
    .bail()
    .isLength({ max: 50 })
    .withMessage("First name must be 50 characters or fewer."),
  body("lastname")
    .trim()
    .notEmpty()
    .withMessage("Last name is required.")
    .bail()
    .isLength({ max: 50 })
    .withMessage("Last name must be 50 characters or fewer."),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .bail()
    .isEmail()
    .withMessage("Enter a valid email address."),
  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required.")
    .bail()
    .matches(/^\+?[0-9\s().-]+$/)
    .withMessage("Enter a valid phone number.")
    .bail()
    .custom((value) => {
      const digitCount = value.replace(/\D/g, "").length;
      return digitCount >= 7 && digitCount <= 15;
    })
    .withMessage("Phone number must contain 7 to 15 digits."),
  body("muscle_groups")
    .custom((value) => {
      return value.length > 0;
    })
    .withMessage("Select at least one valid muscle group."),
  body("date").trim().notEmpty().withMessage("Workout date is required."),
  body("time")
    .trim()
    .notEmpty()
    .withMessage("Workout time is required.")
    .bail()
    .matches(/^(?:[01]\d|2[0-3]):[0-5]\d$/)
    .withMessage("Enter a valid workout time.")
    .bail()
    .custom((value) => {
      const time = value.split(":").map(Number);
      return time[0] < 17 && time[0] > 8;
    })
    .withMessage("Choose a time between 9:00 AM and 4:00 PM."),
  body("workoutDuration")
    .isIn(["30", "60", "90", "120", "150", "180"])
    .withMessage("Choose a valid workout duration."),
];

module.exports = (params) => {
  const { _workoutService } = params;

  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.workout ? req.session.workout.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.workout ? req.session.workout.message : false;
      return res.render("layout/index", {
        pageTitle: "Book A Workout",
        template: "book-workout",
        errors,
        message,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/", workoutValidation, async (req, res, next) => {
    try {
      req.session.workout = {};

      const validationErrors = validationResult(req);
      if (!validationErrors.isEmpty()) {
        console.error("Failed to book a workout");

        req.session.workout = {
          errors: validationErrors.array(),
        };
        return res.redirect("/workout");
      }

      console.table(req.body);
      const result = await _workoutService.addWorkoutSession(req.body);

      if (result.success) {
        req.session.workout = {
          message: result.message,
        };
        return res.redirect("/workout");
      } else {
        next(result.message);
      }
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
