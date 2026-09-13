const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();

const projectDataPath = path.join(__dirname, '..', 'data', 'projects.json');

const readProjects = async () => {
  const raw = await fs.readFile(projectDataPath, 'utf8');
  return JSON.parse(raw);
};

router.get('/projects', async (req, res) => {
  try {
    const projects = await readProjects();
    res.render('layout/index', {
      siteName: res.app.locals.siteName,
      pageTitle: 'My Projects',
      template: 'projects',
      projects,
    });
  } catch (error) {
    console.error(`Error loading projects: ${error.message}`);
    res.status(500).send('Unable to load project list.');
  }
});

router.get('/projectsList.html', async (req, res) => {
  try {
    const projects = await readProjects();
    res.render('layout/index', {
      siteName: res.app.locals.siteName,
      pageTitle: 'My Projects',
      template: 'projects',
      projects,
    });
  } catch (error) {
    console.error(`Error loading projects page: ${error.message}`);
    res.status(500).send('Unable to load project list page.');
  }
});

router.get('/projects/:id', async (req, res) => {
  try {
    const projects = await readProjects();
    const project = projects.find((item) => item.id === Number(req.params.id));

    if (!project) {
      res.status(404).send('Project not found.');
      return;
    }

    res.json(project);
  } catch (error) {
    console.error(`Error retrieving project details: ${error.message}`);
    res.status(500).send('Unable to load project.');
  }
});

router.get('/api/projects', async (req, res) => {
  try {
    const projects = await readProjects();
    res.json(projects);
  } catch (error) {
    console.error(`Error fetching project JSON: ${error.message}`);
    res.status(500).send('Unable to fetch projects.');
  }
});

router.get('/projects.json', async (req, res) => {
  try {
    const projects = await readProjects();
    res.json(projects);
  } catch (error) {
    console.error(`Error fetching project JSON file: ${error.message}`);
    res.status(500).send('Unable to fetch projects.');
  }
});

router.get('/addProjectForm.html', (req, res) => {
  res.render('layout/index', {
    siteName: res.app.locals.siteName,
    pageTitle: 'Add a Project',
    template: 'add-project',
  });
});

router.get('/add-project', (req, res) => {
  res.render('layout/index', {
    siteName: res.app.locals.siteName,
    pageTitle: 'Add a Project',
    template: 'add-project',
  });
});

router.post('/newProject', async (req, res, next) => {
  try {
    const projects = await readProjects();
    const projectInput = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    const projectToAdd = {
      id: projects.length ? Math.max(...projects.map((item) => item.id)) + 1 : 1,
      title: projectInput.title,
      description: projectInput.desc,
      technologiesUsed: projectInput.tTags || [],
    };

    projects.push(projectToAdd);
    await fs.writeFile(projectDataPath, JSON.stringify(projects, null, 2));
    res.status(200).json(projectToAdd);
  } catch (error) {
    console.error(`Error adding project: ${error.message}`);
    next(error);
  }
});

module.exports = router;
