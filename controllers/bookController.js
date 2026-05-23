const Book = require("../models/Book");
const Student = require("../models/Student");
const Attendant = require("../models/Attendant");
const asyncHandler = require("../utils/asyncHandler");

exports.createBook = asyncHandler(async (req, res) => {
  const existingBook = await Book.findOne({ isbn: req.body.isbn });

  if (existingBook) {
    res.status(400);
    throw new Error("ISBN already exists");
  }

  const book = await Book.create(req.body);

  res.status(201).json(book);
});

exports.getBooks = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const keyword = req.query.search
    ? {
        title: {
          $regex: req.query.search,
          $options: "i",
        },
      }
    : {};

  const books = await Book.find(keyword)
    .populate("authors")
    .populate("borrowedBy")
    .populate("issuedBy")
    .skip((page - 1) * limit)
    .limit(limit);

  const total = await Book.countDocuments(keyword);

  res.json({
    total,
    page,
    pages: Math.ceil(total / limit),
    books,
  });
});

exports.getBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id)
    .populate("authors")
    .populate("borrowedBy")
    .populate("issuedBy");

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  res.json(book);
});

exports.updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(book);
});

exports.deleteBook = asyncHandler(async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);

  res.json({ message: "Book deleted" });
});

exports.borrowBook = asyncHandler(async (req, res) => {
  const { studentId, attendantId, returnDate } = req.body;

  const book = await Book.findById(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  if (book.status === "OUT") {
    res.status(400);
    throw new Error("Book is already borrowed");
    }

    const student = await student.findById(studentId);
    const attendant = await Attendant.findById(attendantId);

    if (!student || !attendant) {
        res.status(404);
        throw new Error("Student or Attendant not found");
        }

        book.status = "OUT";
        book.borrowedBy = studentId;
        book.issuedBy = attendantId;
        book.returnDate = returnDate;

        await book.save();

        const populatedBook = await Book.findById(book._id)
        .populate("authors")
        .populate("borrowedBy")
        .populate("issuedBy");

        res.json({
            message: "Book borrowed successfully",
             book: populatedBook});
});

exports.returnBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    res.status(404);
    throw new Error("Book not found");
  }

  if (book.status === "IN") {
    res.status(400);
    throw new Error("Book is not currently borrowed");
  }

  book.status = "IN";
  book.borrowedBy = null;
  book.issuedBy = null;
  book.returnDate = null;

  await book.save();

  const populatedBook = await Book.findById(book._id)
    .populate("authors")
    .populate("borrowedBy")
    .populate("issuedBy");

  res.json({
    message: "Book returned successfully",
    book: populatedBook,
  });
});