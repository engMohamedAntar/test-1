const { createUser, getAllUsers } = require('../services/userServices');

const router = require('express').Router();
router.post('/', createUser);
router.get('/', getAllUsers);
module.exports = router;