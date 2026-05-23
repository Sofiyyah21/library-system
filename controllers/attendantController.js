const Attendant = require("../models/Attendant");
const asyncHandler = require("../utils/asyncHandler");

exports.createAttendant = asyncHandler(async (req, res) => {
  const attendant = await Attendant.create(req.body);
  res.status(201).json(attendant);
});

exports.getAttendants = asyncHandler(async (req, res) => {
  const attendants = await Attendant.find();
  res.json(attendants);
});