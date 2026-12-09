const sqlite = require("node:sqlite");
const { MongoClient, ObjectId } = require("mongodb");
const { createProject } = require("../exports/projectFactory");
const { projectClass } = require("../exports/projectClass");
const { Buffer } = require("node:buffer");
require("dotenv").config();
const fs = require("fs").promises;
const dbName = process.env.DatabaseName;
const path = require("path");

const uri = process.env.MongoConnectionString;

class ProjectService {
  constructor() {}

  async getProjects() {
    try {
      const database = new sqlite.DatabaseSync(`./${dbName}`);

      const sqlCmd = database.prepare(`SELECT * FROM projects`);
      const raw = sqlCmd.all();

      // Array of project classes to return.
      const projectsArray = [];
      raw.forEach((project) => {
        const tagsArray = [];
        // Also need to provide a techtag array list
        // Each techtag has the projects ID attached to it.
        const sqlCmd = database.prepare(
          `SELECT * FROM TechTags WHERE project_id = ?`,
        );
        const tags = sqlCmd.all(project._id);

        tags.forEach((tag) => {
          tagsArray.push(tag.Technology);
        });

        // const thumbnail = project.Thumbnail;

        // // Convert MongoDB Binary/Buffer into Base64.
        // const projC = createProject(
        //   project.Title,
        //   project.Description,
        //   tagsArray,
        //   thumbnail,
        // );

        // if (thumbnail) {
        //   const imageBuffer = Buffer.isBuffer(thumbnail)
        //     ? thumbnail
        //     : thumbnail.buffer.subarray(0, thumbnail.position);

        //   projC.ThumbnailBase64 = imageBuffer.toString("base64");
        // }
        const thumbnail = project.Thumbnail;

        let projC = {
          _id: project._id,
          Title: project.Title,
          Description: project.Description,
          tagsArray,
          Thumbnail: thumbnail,
        };

        if (thumbnail) {
          projC.ThumbnailBase64 = thumbnail;
        }

        projectsArray.push(projC);
      });

      return projectsArray;
    } catch (err) {
      console.error(err);
      throw err;
    }
  }

  async getProjectById(id) {
    try {
      const projects = await this.getProjects();

      const result = projects.find(proj => proj._id == id);

      if (!result) {
        return null; // Handled in routing.
      }

      console.table(result);
      console.log(Array.isArray(result.tagsArray));

      return result;
    } catch (err) {
      return {
        success: false,
        message: err.message,
      };
    }
  }

  async addProject(projectInput) {
    try {
      const database = new sqlite.DatabaseSync(`./${dbName}`);

      // Comes in as data:image/png;base64,(foo)
      // Must separate off the first part.
      const base64Image = projectInput.Thumbnail.split(",")[1];
      projectInput.Thumbnail = base64Image;

      const id = new ObjectId().toString();
      const sqlCmd = database.prepare(
        `INSERT INTO projects VALUES (?, ?, ?, ?)`,
      );

      sqlCmd.run(id, projectInput.Title, projectInput.Description, base64Image);

      // And insert the tech tags...
      projectInput.Technologies.forEach((tech) => {
        const sqlCmd2 = database.prepare(`INSERT INTO TechTags VALUES (?, ?)`);
        sqlCmd2.run(id, tech);
      });

      return {
        success: true,
        message: "Project submitted successfully!",
      };
    } catch (err) {
      console.error(err);
      return {
        success: false,
        message: err.message,
      };
    }
  }
}

module.exports = ProjectService;
