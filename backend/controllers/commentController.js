import Comment from "../models/commentModel.js";

// Create a new comment (protected)
export const createComment = async (req, res) => {
  try {
    const { text, projectId } = req.body;

    if (!text || !projectId) {
      return res.status(400).json({ message: "Text and projectId are required" });
    }

    const comment = new Comment({
      text,
      userId: req.user.id, // comes from auth middleware
      projectId,
    });

    const createdComment = await comment.save();
    await createdComment.populate("userId", "name email");

    res.status(201).json(createdComment);
  } catch (error) {
    console.error("Error creating comment:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all comments for a specific project (public)
export const getCommentsByProject = async (req, res) => {
  try {
    const projectId = req.params.id;
    const comments = await Comment.find({ projectId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ message: "Server error" });
  }
};
