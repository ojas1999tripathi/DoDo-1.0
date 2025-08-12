const User = require("../models/User");

exports.findByEmail = async (email) => {
  return User.findOne({ email });
};

exports.findById = async (id) => {
  return User.findById(id);
};

exports.createUser = async (userData) => {
  const user = new User(userData);
  return user.save();
};