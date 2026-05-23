const Book = require("../models/Book");

const getOverdueBooks = async (req, res) => {
    const today = new Date();

    const overdueBooks = await Book.find({
        dueDate: { $lt: today },
        status: "borrowed",
    })
    .populate("borrowedBY")
    .populate("issuedBy")
    .populate("authors");

    return overdueBooks;
};

module.exports = getOverdueBooks
