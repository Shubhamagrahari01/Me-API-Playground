const mongoose = require("mongoose");
require("dotenv").config();

const Profile = require("./models/Profile");
const Project = require("./models/Project");

mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
  await Profile.deleteMany();
  await Project.deleteMany();

  await Profile.create({
    name: "Shubham Kumar Agrahari",
    email: "shubham@email.com",
    education: "B.Tech IT - Arya College of Engineering & IT",
    skills: [
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "HTML",
      "CSS",
      "REST APIs",
      "Salesforce",
      "Apex",
      "SOQL",
      "Lightning Web Components",
      "Git",
      "Postman"
    ]
  });

  await Project.insertMany([
    {
      title: "Smart College Event Management",
      description: "Web app to manage college events with admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Express"]
    },
    {
      title: "Me-API Playground",
      description: "Personal profile exposed as API with minimal UI.",
      tech: ["Node.js", "Express", "MongoDB", "React"]
    },
    {
      title: "E-Commerce Frontend",
      description: "Responsive e-commerce UI with filters and cart.",
      tech: ["React", "CSS", "JavaScript"]
    },
    {
      title: "REST API for Blog Platform",
      description: "Backend API for posts, users, and comments.",
      tech: ["Node.js", "Express", "MongoDB"]
    },
    {
      title: "Salesforce Lead Management",
      description: "Custom Salesforce app to manage leads and automations.",
      tech: ["Salesforce", "Apex", "SOQL", "LWC"]
    },
    {
      title: "Salesforce Case Automation",
      description: "Automated case assignment and SLA tracking.",
      tech: ["Salesforce", "Apex", "Flows"]
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio showcasing projects and skills.",
      tech: ["HTML", "CSS", "JavaScript"]
    }
  ]);

  console.log("Database seeded successfully");
  process.exit();
};

seed();
