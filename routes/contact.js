const express = require('express');
const router = express.Router();

router.get('/contact', (req, res) => {
  res.render('layout/index', {
    siteName: res.app.locals.siteName,
    pageTitle: 'Contact Me',
    template: 'contact',
  });
});

router.get('/contactForm.html', (req, res) => {
  res.render('layout/index', {
    siteName: res.app.locals.siteName,
    pageTitle: 'Contact Me',
    template: 'contact',
  });
});

module.exports = router;
