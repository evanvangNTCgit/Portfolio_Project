const path = require('path');
const rateLimit = require('express-rate-limit');
const express = require('express');
const app = express();
const portNumber = process.env.PORT || 3000;

const ProjectService = require('./services/projectService');
const routes = require('./routes/server');

const _projectService = new ProjectService();

const limit = rateLimit({
  windowMs: 600000,
  max: 1000,
  message: 'Too many request',
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.siteName = 'Evan Vang Portfolio';

app.use(limit);
app.use(express.json());
app.use(express.text());

app.use('/', routes({ _projectService }));

app.use(express.static(path.join(__dirname)));

app.listen(portNumber, () => {
  console.log(`Server is listening at http://localhost:${portNumber}`);
});
