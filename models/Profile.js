const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  name: String,
  email: String,
  education: String,
  skills: [String],

  projects: [
    {
      title: String,
      description: String,
      skills: [String],
    },
  ],

  work: [
    {
      company: String,
      role: String,
    },
  ],
});

module.exports = mongoose.model("Profile", profileSchema);
