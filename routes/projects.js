const express = require("express");
const { isPaired } = require("../exports/isPaired");

const router = express.Router();

// Imports for checking user POSTS.
const { check, validationResult } = require("express-validator");

// Array of validations for Project POSTs.
const validations = [
  check("Title")
    .trim()
    .isLength({ min: 2 })
    .custom(isPaired) // Custom validation
    .escape()
    .withMessage(
      "Title must be 2 characters long. And have proper bracketing (a proper closing & opening bracket order)[]{}",
    ),
  check("Description")
    .trim()
    .isLength({ min: 5 })
    .custom(isPaired) // Custom validation
    .escape()
    .withMessage(
      "Description must be atleast 5 characters long. And have proper bracketing (a proper closing & opening bracket order)[]{}",
    ),
  check("Technologies")
    .isArray()
    .custom((arr) => arr.length > 0)
    .withMessage("Please choose atleast 1 tech tag."),
  check("Thumbnail")
    .isString()
    .bail()
    .matches(/^data:image\/(?:png|jpeg);base64,/i)
    .withMessage("Please choose a PNG or JPEG thumbnail."),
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

  router.get("/:id", async (req, res, next) => {
    try {
      /**
       * TODO:
       * Struggles on project-view for one with a thumbnail.
       */
      console.log("User trying to find a specific project");
      const project = await _projectService.getProjectById(req.params.id);

      if (!project) {
        console.error("project not found");
        return res.sendStatus(404);
      }

      // // Convert MongoDB Binary/Buffer into Base64.
      // const thumbnail = project.Thumbnail;

      // if (thumbnail) {
      //   const imageBuffer = Buffer.isBuffer(thumbnail)
      //     ? thumbnail
      //     : thumbnail.buffer.subarray(0, thumbnail.position);

      //   project.ThumbnailBase64 = imageBuffer.toString("base64");
      // }

      return res.render("layout/index", {
        pageTitle: "Projects",
        template: "project-view",
        project: project,
      });
      // return res.json(project);
    } catch (err) {
      return next(err);
    }
  });

  router.post("/newProject", validations, async (req, res, next) => {
    try {
      req.session.projects = {};

      const errors = validationResult(req).array();

      if (errors.length > 0) {
        return res.status(400).json(errors);
      } else {
        const projectInput =
          typeof req.body === "string" ? JSON.parse(req.body) : req.body;

        const result = await _projectService.addProject(projectInput);

        if (!result.success) {
          console.error("Failed to save project:", result.message);
          return res
            .status(500)
            .json({ message: "Unable to save the project. Please try again." });
        }

        return res.status(201).json({ message: "Received Project Form!" });
      }
    } catch (err) {
      console.error(err.message);
      return next(err);
    }
  });

  return router;
};
