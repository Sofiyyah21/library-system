const express = require('express');
const router = express.Router();
const {
    createAttendant,
    getAttendants,
} = require('../controllers/attendantController');

router.route('/').post(createAttendant).get(getAttendants);

module.exports = router;