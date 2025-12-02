// THIS IS NOT FOR THE INDEX HTML PAGE;

const path = require('path');
const fs = require('fs');
const rateLimit = require('express-rate-limit');
const express = require('express');
const app = express();
const portNumber = process.env.PORT || 3000;

// I need my projects
const projects = require('../src/projects.json');
// Found a way to limit client requests.
const limit = rateLimit({
  windowMs: 600000, // 10 minutes in milliseconds.
  max: 1000,
  message: 'Too many request',
});
 app.use(limit);

// This allows me to parse JSON
app.use(express.json());

// Allows me to work with text files
app.use(express.text());

/**
 * Express will also autoatically look for an index.html file
 * And use middle ware to automatically overwrite my app.get('/')
 */
// Giving server access to static zoo files.
app.use(express.static(path.join(__dirname, '../src')));

app.get('/', (req, res) => {
  const filePath = path.join(__dirname, '../src/projects.json');
  const read = fs.createReadStream(filePath);
  read.pipe(res);
});

// Here you can simply see all the projects
// Data stored securley in this JSON.
app.get('/projects', (req, res) => {
  try {
    res.json(projects);
  } catch (e) {
    console.log(`User failed to see all projects \n ${e.message}`);
    res.sendStatus(404);
  }
});

/**
 * Okay so the user will have to input their own ID in the url path
 * Then it gets looked through in my projects JSON.
 * And returns it there.
 */
app.get('/projects/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    let project;
    // Loop through all the projects... If an ID matches set it to the project variable
    projects.forEach((p) => {
      if (p.id === id) {
        project = p;
      }
    });

    // User could not find the project...
    if (!project) {
      console.log('User could not find their project');
      res.sendStatus(404);
    } else {
      console.log(
        `User found the project queried for ${project.id} ${project.title}`
      );
      res.send(project);
    }
  } catch (e) {
    console.log(`Error in trying to get a project \n ${e.message}`);
  }
});
// Okay so I am handling JSON data.

// In this section I plan to have the application post a submitted project that followed my TV4 JSON validation.
app.post('/newProject', (req, res) => {
  try {
    console.log('User submitted a new project');
    console.log(req.body);

    // We have to give an id here though
    let project = JSON.parse(req.body);
    project.id = projects.length + 1;

    // It is already validated at the addproject file so we can just push it here.
    projects.push(project);
    console.log(projects);
  } catch (e) {
    res.sendStatus(404);
    console.log(e.message);
  }
});

app.listen(portNumber, () => {
  console.log(`Server is listening at http://localhost:${portNumber}`);
});
