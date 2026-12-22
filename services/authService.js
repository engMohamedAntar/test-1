//authService.js
const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const createJwt = require("../utils/createJWT");
const jwt = require("jsonwebtoken");

// @desc signUp
// @route POST localhost:3000/auth/signUp
// @access Public
exports.signUp = asyncHandler(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });
  if (user) return next(new Error("User already exists"));

  const newUser = await User.create(req.body);
  const token = createJwt({ id: newUser.id });

  res.status(201).json({ data: newUser, token });
});
