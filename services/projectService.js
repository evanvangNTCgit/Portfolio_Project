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
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-portfolio");
      const collection = db.collection("projects");
      const cursor = collection.find({});

      const raw = await cursor.toArray();
      return raw;
    } catch (err) {
      return err;
    }
  }

  async getProjectById(id) {
    const projects = await this.getProjects();
    return (
      projects.find((project) => Number(project.id) === Number(id)) || null
    );
  }

  async addProject(projectInput) {
    try {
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
