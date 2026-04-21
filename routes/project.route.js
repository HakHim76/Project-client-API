const express = require("express")
const router = express.Router();
const Project = require("../models/project.model.js")


// SHOW ALL PROJECTS
router.get("/", async (req,res) => {
  try {
    const projects = await Project.find({})
    res.status(200).json(projects)
    
  } catch (error) {
    res.status(500).json({msg:error.message})
    console.log("error in displaying all projects", error.message)
    
  }
})
// SHOW ONE PROJECT
// CREATE A PROJECT
router.post("/", async (req,res)=>{
try {
    console.log(req.body)
    if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ msg: "all fields are required" });
}
    const newProject = new Project(req.body)
    console.log("Incoming status:", req.body.status);
    const project = await newProject.save()
    res.status(201).json(project)
    
} catch (error) {
    res.status(500).json({msg: error.message})
    
}
})



// UPDATE A PROJECT
// DELETE A PROJECT


module.exports = router;