const express = require("express");

const router = express.Router();

// Imports for checking user POSTS.
const { check, validationResult } = require("express-validator");

// Array of validations for Project POSTs.
const validations = [
  check("title")
    .trim()
    .isLength({ min: 2 })
    .escape()
    .withMessage("Title must be 2 characters long."),
  check("description")
    .trim()
    .isLength({ min: 5 })
    .escape()
    .withMessage("Description must be atleast 5 characters long"),
  check("technologiesUsed")
    .isArray()
    .custom((arr) => arr.length > 0)
    .withMessage("Please choose atleast 1 tech tag."),
];

module.exports = (params) => {
  const { _projectService } = params;

  router.get("/", async (req, res, next) => {
    try {
      const projects = await _projectService.getProjects();

      // If there are any errors return that otherwise false...
      const errors = req.session.projects ? req.session.projects.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.projects
        ? req.session.projects.message
        : false;

      return res.render("layout/index", {
        pageTitle: "Projects",
        template: "projects",
        projects,
        message,
        errors,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get("/projects/:id", async (req, res, next) => {
    try {
      const project = await _projectService.getProjectById(req.params.id);

      if (!project) {
        return res.sendStatus(404);
      }

      return res.json(project);
    } catch (err) {
      return next(err);
    }
  });

  router.post("/newProject", validations, async (req, res, next) => {
    try {
      req.session.projects = {};

      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        // return res.redirect("/projects");
        return res.status(400).send(errors.array());
      } else {
        const projectInput =
          typeof req.body === "string" ? JSON.parse(req.body) : req.body;

          console.table(projectInput);

       // await _projectService.addProject(projectInput);

        return res.status(201).send({ message: "Received Project Form!" });
      }
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
