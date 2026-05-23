const express = require('express');
const router = express.Router();
const {
    createBook,
    getBooks,
    getBook,
    updateBook,
    deleteBook,
    borrowBook,
    returnBook,
} = require('../controllers/bookController');

router.route('/').post(createBook).get(getBooks);
router
.route('/:id')
.get(getBook)
.put(updateBook)
.delete(deleteBook);

router.post('/:id/borrow', borrowBook);
router.post('/:id/return', returnBook);

module.exports = router;