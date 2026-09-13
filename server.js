// THIS IS NOT FOR THE INDEX HTML PAGE;

const path = require('path');
const fs = require('fs').promises;
const rateLimit = require('express-rate-limit');
const express = require('express');
const app = express();
const portNumber = process.env.PORT || 3000;

// I need my projects
const projects = require('./projects.json');

// Found a way to limit client requests.
const limit = rateLimit({
  windowMs: 600000, // 10 minutes in milliseconds.
  max: 1000,
  message: 'Too many request',
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.siteName = 'Evan Vang Portfolio';

app.use(limit);

// This allows me to parse JSON
app.use(express.json());

// Allows me to work with text files
app.use(express.text());

app.get('/', (req, res, next) => {
  try {
    return res.render('layout/index', {
      pageTitle: 'Home',
      template: 'home',
    });
  } catch (err) {
    return next(err);
  }
});

app.get('/contact', (req, res, next) => {
  try {
    return res.render('layout/index', {
      pageTitle: 'Contact',
      template: 'contact',
    });
  } catch (err) {
    return next(err);
  }
});

app.get('/add-project', (req, res, next) => {
  try {
    return res.render('layout/index', {
      pageTitle: 'Add Project',
      template: 'add-project',
    });
  } catch (err) {
    return next(err);
  }
});

app.get('/projects', (req, res, next) => {
  try {
    return res.render('layout/index', {
      pageTitle: 'Projects',
      template: 'projects',
    });
  } catch (err) {
    return next(err);
  }
});

// Here you can simply see all the projects
// Data stored securley in this JSON.
app.get('/api/projects', (req, res) => {
  try {
    const getTheProjectJson = async () => {
      const data = await fs.readFile('./projects.json');
      res.json(JSON.parse(data));
    };
    getTheProjectJson();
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
app.post('/newProject', (req, res, next) => {
  try {
    console.log('User submitted a new project');
    console.log(req.body);

    // We have to give an id here though
    let projectInput = JSON.parse(req.body);

    const id = projects.length + 1;
    const projectToAdd = {
      id: id,
      title: projectInput.title,
      description: projectInput.description,
      technologiesUsed: projectInput.technologiesUsed,
    };
    // It is already validated at the addproject file so we can just push it here.

    try {
      projects.push(projectToAdd);

      /**
       * Alright this function reads a file
       * Then parses the file (for JSON)
       * Then I can overwrite the parsed JSON file
       * Then set that modified version of the parsed json file TO THE ORIGINAL JSON FILE
       */
      const overwriteProjectsJSON = (fn, value) => {
        fs.readFile(fn)
          .then((body) => JSON.parse(body))
          .then((json) => {
            let n = json.push(value);
            json.value = n;
            return json;
          })
          .then((json) => JSON.stringify(json, null, 4))
          .then((body) => fs.writeFile(fn, body))
          .catch((err) => console.error(err));
      };

      overwriteProjectsJSON('./projects.json', projectToAdd);
      console.table(projects);
      res.status(200);
    } catch (e) {
      throw new Error(
        `Error in pushing Users new project to the projecs.json likely does not have the file. \n ${e.message}`
      );
    }
  } catch (e) {
    res.sendStatus(404);
    console.error(
      `Error in adding user's new project \n ${e.message} \n ${e.message}`
    );
    next(e);
  }
});

// Giving server access to static project files.
app.use(express.static(path.join(__dirname)));

app.listen(portNumber, () => {
  console.log(`Server is listening at http://localhost:${portNumber}`);
});
