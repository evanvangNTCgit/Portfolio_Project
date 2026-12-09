const express = require("express");

const projectRoute = require("./projects");
const contactRoute = require("./contact");
const wordleRoute = require('./wordle');
const workoutRoute = require('./bookWorkout');
const bookWorkout = require("./bookWorkout");

const router = express.Router();

module.exports = (params) => {
  const { _projectService } = params;

  router.get("/", async (req, res, next) => {
    try {
      return res.render("layout/index", {
        pageTitle: "Home",
        template: "home",
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get("/add-project", async (req, res, next) => {
    try {
      return res.render("layout/index", {
        pageTitle: "Add Project",
        template: "add-project",
      });
    } catch (err) {
      return next(err);
    }
  });
  //   try {
  //     // If there are any errors return that otherwise false...
  //     const errors = req.session.projects ? req.session.projects.errors : false;

  //     // If there are any success message return that otherwise false...
  //     const message = req.session.projects
  //       ? req.session.projects.message
  //       : false;

  //     return res.render("layout/index", {
  //       pageTitle: "Projects",
  //       template: "projects",
  //       message,
  //       errors,
  //     });
  //   } catch (err) {
  //     return next(err);
  //   }
  // });

  router.use("/projects", projectRoute({ _projectService }));
  router.use("/contact", contactRoute(params));
  router.use('/wordle', wordleRoute(params));
  router.use('/workout', bookWorkout(params));

  return router;
};
