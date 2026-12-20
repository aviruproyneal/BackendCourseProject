const express = require('express');
const pages = require('../controllers/pages');
const saveMessage = require('../controllers/messages');

const router = express.Router();

router.get('/', pages.home);
router.get('/about', pages.about);
router.get('/contact', pages.contact);
router.post('/contact', saveMessage);
router.get('/search', pages.search);
router.get('/item/:id', pages.item);

module.exports = router;
