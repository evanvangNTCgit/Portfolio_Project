const path = require('path');
const rateLimit = require('express-rate-limit');
const express = require('express');
const app = express();
const portNumber = process.env.PORT || 3000;
const createError = require("http-errors");
const bodyParser = require("body-parser");
const cookieSession = require("cookie-session");

// services
const ProjectService = require('./services/projectService');
const ContactService = require('./services/contactService');
const WorkoutService = require('./services/workoutService');

const _workoutService = new WorkoutService();
const _projectService = new ProjectService();
const _contactService = new ContactService();

// Routes for backend.
const routes = require('./routes/server');

// For parsing HTML Form Posts...
app.use(bodyParser.urlencoded({ extended: true }));
// Base64 encoding makes a 16 MB image larger in the JSON request body.
app.use(bodyParser.json({ limit: "22mb" }));



const limit = rateLimit({
  windowMs: 600000,
  max: 1000,
  message: 'Too many request',
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('views', path.join(__dirname, '/views'));
app.use(express.static(path.join(__dirname)));
app.use(express.static(path.join(__dirname, '/exports')));
app.locals.siteName = 'Evan Vang Portfolio';

// For application to use cookies:
app.use(
  cookieSession({
    name: "session",
    keys: ["Ghdur687399s7w", "hhjjdf89s866799"],
  }),
);

app.use(limit);
app.use(express.text());

app.use('/', routes({ _projectService, _contactService, _workoutService }));

// If user goes to an area without a provided route.
app.use((req, res, next) => {
  return next(createError(404, "File not found"));
});

// If an error occurs let us take the client to an error page.
app.use((err, req, res, next) => {
  if (req.path === "/projects/newProject") {
    const status = err.status || 500;
    console.error(err);
    return res.status(status).json({
      message: status === 413
        ? "The selected image is too large. Please choose a smaller image."
        : "Unable to process the project submission.",
    });
  }

  res.locals.message = err.message;
  console.error(err);
  const status = err.status || 500;
  res.locals.status = status;
  res.status(status);
  res.render("error");
});

app.listen(portNumber, () => {
  console.log(`Server is listening at http://localhost:${portNumber}`);
});
