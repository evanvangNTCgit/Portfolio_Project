const sqlite = require("node:sqlite");
const { MongoClient, ObjectId } = require("mongodb");
const { createProject } = require("../exports/projectFactory");
const { projectClass } = require("../exports/projectClass");
const { Buffer } = require("node:buffer");
require("dotenv").config();
const fs = require("fs").promises;
const dbName = process.env.DatabaseName;
const path = require("path");

class WorkoutService {
  constructor() {}

  async addWorkoutSession({
    firstname,
    lastname,
    email,
    phone,
    muscle_groups,
    date,
    time,
    workoutDuration,
  }) {
    try {
      const database = new sqlite.DatabaseSync(`./${dbName}`);

      const id = new ObjectId().toString();

      // Commands to insert both muscle groups (since its an array separate table)
      // And workouts.
      const sqlCmd = database.prepare(
        `INSERT INTO Workouts VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      const sqlCmd2 = database.prepare(
        `INSERT INTO musclegroupworkouts VALUES (?, ?)`,
      );

      sqlCmd.run(
        id,
        firstname,
        lastname,
        email,
        phone,
        time,
        workoutDuration,
        date,
      );

      for (let i = 0; i < muscle_groups.length; i++) {
        sqlCmd2.run(id, muscle_groups[i]);
      }

      return {
        success: true,
        message: "Workout scheduled successfully!",
      };
    } catch (err) {
      return {
        success: false,
        message: err.message,
      };
    }
  }
}

module.exports = WorkoutService;