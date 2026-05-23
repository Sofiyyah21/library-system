require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");
const errorHandler = require("./middlewares/errorMiddleware.js")

const authRoutes = require("./routes/authRoutes");
const authorRoutes = require("./routes/authorRoutes");
const studentRoutes = require("./routes/studentRoute");
const attendantRoutes = require("./routes/attendantRoutes");
const bookRoutes = require("./routes/bookRoutes");

connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("Welcome to the Library Management System API");
});

app.use("/api/auth", authRoutes);
app.use("/api/authors", authorRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/attendants", attendantRoutes);
app.use("/api/books", bookRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 6000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});