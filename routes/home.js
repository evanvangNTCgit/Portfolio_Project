const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('layout/index', {
    siteName: res.app.locals.siteName,
    pageTitle: 'Home',
    template: 'home',
  });
});

router.get('/index.html', (req, res) => {
  res.render('layout/index', {
    siteName: res.app.locals.siteName,
    pageTitle: 'Home',
    template: 'home',
  });
});

module.exports = router;
