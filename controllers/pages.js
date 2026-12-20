const path = require('path');
const views = path.join(__dirname, '..', 'views');

function home(req, res) {
  res.sendFile(path.join(views, 'index.html'));
}

function about(req, res) {
  res.sendFile(path.join(views, 'about.html'));
}

function contact(req, res) {
  res.sendFile(path.join(views, 'contact.html'));
}

function search(req, res) {
  const query = req.query.q;
  if (typeof query !== 'string' || !query.trim()) {
    return res.status(400).send('Enter a search term.');
  }

  res.type('text').send('Search term: ' + query.trim());
}

function item(req, res) {
  res.type('text').send('Item ID: ' + req.params.id);
}

function notFound(req, res) {
  res.status(404).sendFile(path.join(views, '404.html'));
}

module.exports = { home, about, contact, search, item, notFound };
