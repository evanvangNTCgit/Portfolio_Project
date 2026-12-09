const path = require("node:path");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const TerserPlugin = require("terser-webpack-plugin");

module.exports = {
  mode: "production",
  entry: {
    addProj: [
      "./exports/sanitize.js",
      "./exports/generateCSRFToken.js",
      "./exports/addProjectForm.js",
    ],
    home: [
      "./components/FunFact/Fun-Fact-Component.js",
      "./exports/installPrompt.js",
      "./styles/styles.css",
    ],
    contactRegEx: "./views/pages/Scripts/contactFormRegEx.js",
    filterProj: "./views/pages/Scripts/filterProjects.js",
    wordle: [
      "./views/pages/Scripts/wordle.js",
      "./exports/getRandomWordleWord.js",
      "./exports/wordleWordsSingleton.js",
    ],
    bookWorkout: ["./views/pages/Scripts/multiStepWorkoutForm.js"],
  },
  module: {
    rules: [
      { test: /\.js$/, type: "javascript/auto" },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
    ],
  },
  optimization: {
    minimize: true,
    minimizer: [
      new CssMinimizerPlugin({
        parallel: true, // Recommended to turn on in documentation.
      }),
      new TerserPlugin(),
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "[name].dist.css",
    }),
  ],
  output: {
    path: path.resolve(__dirname, "views", "dist"),
    filename: "[name].bundle.js",
    publicPath: "/dist/",
    clean: true,
  },
};
