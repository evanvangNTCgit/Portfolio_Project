const express = require("express");

const router = express.Router();

module.exports = (params) => {
  router.get("/", async (req, res, next) => {
    try {
      return res.render("layout/index", {
        pageTitle: "Book A Workout",
        template: "book-workout",
      });
    } catch (err) {
      return next(err);
    }
  });

  /**
   * What is sent 
   * {
   * muscle_groups: array of string with muscle groups.
   * date: date of workout
   * time: time of workout to start in military time
   * workoutDuration: duration of workout in minutes.
   * }
   */
  router.post("/", async (req, res, next) => {
    try {
      const muscleGroups = req.body.muscleGroups;
      const duration = req.body.duration;
      const date = req.body.date;
      const time = req.body.time;

      console.table(req.body);


      // Return a success response to the user
      return res.json({ message: "Workout booked successfully" });
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
