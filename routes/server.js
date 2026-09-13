const express = require('express');

const projectRoute = require('./projects');

const router = express.Router();

module.exports = (params) => {
  const { _projectService } = params;

  router.get('/', async (req, res, next) => {
    try {
      return res.render('layout/index', {
        pageTitle: 'Home',
        template: 'home',
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/contact', async (req, res, next) => {
    try {
      return res.render('layout/index', {
        pageTitle: 'Contact',
        template: 'contact',
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/add-project', async (req, res, next) => {
    try {
      return res.render('layout/index', {
        pageTitle: 'Add Project',
        template: 'add-project',
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get('/projects', async (req, res, next) => {
    try {
      return res.render('layout/index', {
        pageTitle: 'Projects',
        template: 'projects',
      });
    } catch (err) {
      return next(err);
    }
  });

  router.use('/api', projectRoute({ _projectService }));

  return router;
};
