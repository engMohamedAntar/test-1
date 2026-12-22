//authRoute.js
const express= require('express');
const router= express.Router();
const {signUp}= require('../services/authService');

router.post('/signUp', signUp);

module.exports= router;