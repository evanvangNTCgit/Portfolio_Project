const path = require('path');
const rateLimit = require('express-rate-limit');
const express = require('express');

const app = express();
const portNumber = process.env.PORT || 3001;

const homeRoute = require('./routes/home');
const contactRoute = require('./routes/contact');
const projectRoute = require('./routes/projects');

const limit = rateLimit({
  windowMs: 600000,
  max: 1000,
  message: 'Too many requests',
});

app.use(limit);
app.use(express.json());
app.use(express.text());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.siteName = 'Evan Vang Portfolio';

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'public', 'images')));

app.get('/service-worker.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'service-worker.js'));
});

app.use(homeRoute);
app.use(contactRoute);
app.use(projectRoute);

app.listen(portNumber, () => {
  console.log(`Server is listening at http://localhost:${portNumber}`);
});
