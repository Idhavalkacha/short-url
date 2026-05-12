const express = require('express');
const router = express.Router();
const {signUp, logIn} = require('../controllers/user');

router.post('/', signUp);
router.post('/login', logIn);

module.exports = router;