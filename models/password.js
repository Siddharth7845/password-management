const mongoose = require("mongoose");

const PasswordSchema = new mongoose.Schema({
  userId: String,
  website: String,
  username: String,
  password: String,
  category: String
});

module.exports = mongoose.model("Password", PasswordSchema);
