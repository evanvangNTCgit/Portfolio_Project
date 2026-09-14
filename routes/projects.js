const express = require('express');

const router = express.Router();

module.exports = (params) => {
  const { _projectService } = params;

  router.get('/projects', async (req, res, next) => {
    try {
      const projects = await _projectService.getProjects();
      return res.json(projects);
    } catch (err) {
      return next(err);
    }
  });

  router.get('/projects/:id', async (req, res, next) => {
    try {
      const project = await _projectService.getProjectById(req.params.id);

      if (!project) {
        return res.sendStatus(404);
      }

      return res.json(project);
    } catch (err) {
      return next(err);
    }
  });

  router.post('/newProject', async (req, res, next) => {
    try {
      const projectInput = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      const newProject = await _projectService.addProject(projectInput);

      console.log(`Successfully added new project ${newProject.id}, ${newProject.title}`);
      

      return res.status(201).json(newProject);
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
