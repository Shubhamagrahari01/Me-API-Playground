const Project = require("../models/Project");

exports.getProjects = async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
};

exports.searchBySkill = async (req, res) => {
  const q = req.query.q || "";
  const result = await Project.find({
    tech: { $regex: q, $options: "i" }
  });
  res.json(result);
};
