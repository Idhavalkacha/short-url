const express = require('express');
const router = express.Router();
const {createShortUrl, redirectToUrl, getAnalytics, home} = require('../controllers/url');

router.post('/', createShortUrl);
router.get('/:shortId', redirectToUrl);
router.get('/analytics/:shortId', getAnalytics);

module.exports = router;