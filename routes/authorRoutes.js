const express = require('express');
const router = express.Router();
const {
    createAuthor,
    getAuthors,
    getAuthor,
    updateAuthor,
    deleteAuthor,
} = require('../controllers/authorController');

router.route('/').post(createAuthor).get(getAuthors);
router
.route('/:id')
.get(getAuthor)
.put(updateAuthor)
.delete(deleteAuthor);

module.exports = router;