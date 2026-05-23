const Author = require("../models/Author");
const asyncHandler = require("../utils/asyncHandler");

exports.createAuthor = asyncHandler(async (req, res) => {
  const author = await Author.create(req.body);
  res.status(201).json(author);
});

exports.getAuthors = asyncHandler(async (req, res) => {
  const authors = await Author.find();
  res.json(authors);
});

exports.getAuthor = asyncHandler(async (req, res) => {
  const author = await Author.findById(req.params.id);

  if (!author) {
    res.status(404);
    throw new Error("Author not found");
  }

  res.json(author);
});

exports.updateAuthor = asyncHandler(async (req, res) => {
  const author = await Author.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(author);
});

exports.deleteAuthor = asyncHandler(async (req, res) => {
  await Author.findByIdAndDelete(req.params.id);

  res.json({ message: "Author deleted" });
});