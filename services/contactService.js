const sqlite = require("node:sqlite");
const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const uri = process.env.MongoConnectionString;
const dbName = process.env.DatabaseName;
const Contact = require("./contactClass");

class ContactService {
  constructor() {}

  /**
   * According to NodeJS documentation should open and close database for each query with its built in SQLite package.
   * @param {*} param0 JSON object with name, email, phone, message in this order to send.
   * @returns
   */
  async sendContactForm({ name, email, phoneNumber, message }) {
    try {
      const database = new sqlite.DatabaseSync(`./${dbName}`);

      const sqlCmd = database.prepare(
        `INSERT INTO messages VALUES (?, ?, ?, ?, ?)`,
      );
      console.log(name, email, phoneNumber, message);
      sqlCmd.run(new ObjectId().toString(), name, email, phoneNumber, message);
      database.close();
      return {
        success: true,
        message: "Contact form submitted successfully",
      };
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
  }
}

module.exports = ContactService;
