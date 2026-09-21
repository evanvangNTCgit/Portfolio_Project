const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const fs = require("fs").promises;
const path = require("path");

const uri = process.env.MongoConnectionString;

class ProjectService {
  constructor() {
    this.filePath = path.join(__dirname, "..", "projects.json");

    this.MongoClient = new MongoClient(uri);
  }

  async getProjects() {
    const raw = await fs.readFile(this.filePath, "utf8");
    return JSON.parse(raw);
  }

  async getProjectById(id) {
    const projects = await this.getProjects();
    return (
      projects.find((project) => Number(project.id) === Number(id)) || null
    );
  }

  async addProject(projectInput) {
    try {
      // const projects = await this.getProjects();

      // const newProject = {
      //   id: projects.length ? Math.max(...projects.map((p) => Number(p.id))) + 1 : 1,
      //   title: projectInput.title,
      //   description: projectInput.description,
      //   technologiesUsed: projectInput.technologiesUsed,
      // };

      // projects.push(newProject);
      // await fs.writeFile(this.filePath, JSON.stringify(projects, null, 2));

      // return newProject;

      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-portfolio");
      const collection = db.collection("projects");

      collection.insertOne(projectInput);

      return {
        success: true,
        message: "Project submitted successfully!",
      };
    } catch (err) {
      return {
        success: false,
        message: err,
      };
    }
  }
}

module.exports = ProjectService;
