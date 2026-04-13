const express = require('express');
const { testcon } = require('../controllers/testController');

//router object 
const router = express.Router();

//Routes
router.get('/', testcon);

//export
module.exports = router;