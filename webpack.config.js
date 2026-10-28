const path = require("node:path");

module.exports = {
  entry: {
    addProj: [
      "/exports/sanitize.js",
      "/exports/generateCSRFToken.js",
      "/exports/addProjectForm.js",
    ],
    home: [
      "/components/FunFact/Fun-Fact-Component.js",
      "/exports/installPrompt.js",
    ],
    contactRegEx: "./views/pages/Scripts/contactFormRegEx.js",
    filterProj: "./views/pages/Scripts/filterProjects.js",
  },
  module: {
    rules: [{ test: /\.js$/, type: "javascript/auto" }],
  },
  output: {
    path: path.resolve(__dirname, "views", "dist"),
    filename: "[name].bundle.js",
    publicPath: "/dist/",
    clean: true,
  },
};
