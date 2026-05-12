const express = require('express');
const router = express.Router();
const {home} = require('../controllers/url');
const {signUpPage, logInPage, adminPage} = require('../controllers/user');
const { restrictToAuthenticated } = require('../middleware/auth');

router.get('/admin', restrictToAuthenticated(['admin']), adminPage);
router.get('/', restrictToAuthenticated(['user', 'admin']), home);
router.get('/signup', signUpPage);
router.get('/login', logInPage);

module.exports = router;