const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const routes = require('./routes');
const { notFound } = require('./controllers/pages');

const app = express();

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(routes);
app.use(notFound);

app.listen(3000, () => {
  console.log('Fitness Log is running at http://localhost:3000');
});
