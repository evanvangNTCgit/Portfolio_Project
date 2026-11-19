const { MongoClient, ObjectId } = require("mongodb");
const { Buffer } = require("node:buffer");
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
      // const raw = [
      //   {
      //     _id: {
      //       $oid: "6a0395e956c6d91bc8a67543",
      //     },
      //     Title: "Angular Zoo",
      //     Description:
      //       "This is a project made in Open Source Web Development B taught at NTC! It uses Typescript, HTML, CSS, Angular, and a .NET backend.",
      //     Technologies: ["HTML", "CSS", "C#"],
      //   },
      //   {
      //     _id: {
      //       $oid: "6a03961a56c6d91bc8a67544",
      //     },
      //     Title: "NTC Tabletop Map",
      //     Description:
      //       "This is a project made in Software Architecture taught at NTC Wausau. It is an ASP.NET MVC project.",
      //     Technologies: ["HTML", "CSS", "C#"],
      //   },
      //   {
      //     _id: {
      //       $oid: "6a039f028052c01e89a50d2e",
      //     },
      //     Title: "Overwatch Tracker",
      //     Description:
      //       "This is a personal project made by Evan Vang to keep track of your wins in Overwatch",
      //     Technologies: ["HTML", "CSS", "SQL"],
      //   },
      //   {
      //     _id: {
      //       $oid: "6ab0a05ac42bb63bf79d441a",
      //     },
      //     Description:
      //       "An application designed for Greenheck to process POTF text files",
      //     Technologies: ["C#", "SQL"],
      //     Title: "Auto AP1",
      //   },
      // ];

      raw.forEach((project) => {
        const thumbnail = project.Thumbnail;
        // Convert MongoDB Binary/Buffer into Base64.

        if (thumbnail) {
          const imageBuffer = Buffer.isBuffer(thumbnail)
            ? thumbnail
            : thumbnail.buffer.subarray(0, thumbnail.position);

          project.ThumbnailBase64 = imageBuffer.toString("base64");
        }
      });

      return raw;
    } catch (err) {
      return err;
    }
  }

  async getProjectById(id) {
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-portfolio");
      const collection = db.collection("projects");
      const filter = { _id: new ObjectId(id) };

      const result = await collection.findOne(filter);

      if (!result) {
        return null; // Handled in routing.
      }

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
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-portfolio");
      const collection = db.collection("projects");

      // Comes in as data:image/png;base64,(foo)
      // Must separate off the first part.
      // Then make a buffer
      const base64Image = projectInput.Thumbnail.split(",")[1];

      console.table(projectInput);
      // https://nodejs.org/api/buffer.html#static-method-bufferfromarray
      const thumbnailBuffer = Buffer.from(base64Image, "base64");
      projectInput.Thumbnail = thumbnailBuffer;

      const result = await collection.insertOne(projectInput);

      console.log("insert result:", result);

      return {
        success: true,
        message: "Project submitted successfully!",
      };
    } catch (err) {
      return {
        success: false,
        message: err.message,
      };
    }
  }
}

module.exports = ProjectService;
