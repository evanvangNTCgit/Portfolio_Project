const express = require("express");

const router = express.Router();

module.exports = (params) => {
  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.contact ? req.session.contact.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.contact ? req.session.contact.message : false;

      return res.render("layout/index", {
        pageTitle: "Wordle",
        template: "wordle-game",
        errors,
        message,
      });
    } catch (err) {
      return next(err);
    }
  });

  return router;
}