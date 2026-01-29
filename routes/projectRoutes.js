const express = require("express");
const {
  getProjects,
  searchBySkill,
} = require("../controllers/projectController");

const router = express.Router();

router.get("/", getProjects);
router.get("/search", searchBySkill);

module.exports = router;
