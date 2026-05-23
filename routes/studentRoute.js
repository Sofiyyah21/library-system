const express = require('express');
const router = express.Router();
const {
    createStudent,
    getStudents,
    getStudent,
} = require('../controllers/studentController');

router.route('/').post(createStudent).get(getStudents);
router.route('/:id').get(getStudent);

module.exports = router;