const express = require('express');
const pages = require('../controllers/pages');

const router = express.Router();

router.get('/', pages.home);
router.get('/about', pages.about);
router.get('/contact', pages.contact);
router.get('/search', pages.search);
router.get('/item/:id', pages.item);

module.exports = router;
