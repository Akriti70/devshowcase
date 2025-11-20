import Project from "../models/projectModel.js";

// Create project (admin only)
export const createProject = async (req, res) => {
  try {
    const { title, description, techStack, githubLink, liveLink, image } = req.body;

    const project = new Project({
      title,
      description,
      techStack,
      githubLink,
      liveLink,
      image,
      createdBy: req.user._id,
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all projects
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate("createdBy", "name email");
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get single project by ID
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate("createdBy", "name email");
    if (project) res.json(project);
    else res.status(404).json({ message: "Project not found" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update project
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    project.title = req.body.title || project.title;
    project.description = req.body.description || project.description;
    project.techStack = req.body.techStack || project.techStack;
    project.githubLink = req.body.githubLink || project.githubLink;
    project.liveLink = req.body.liveLink || project.liveLink;
    project.image = req.body.image || project.image;

    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    await project.remove();
    res.json({ message: "Project removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
