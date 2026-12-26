import commentModel from "../models/comment.model.js";

export const createComment = async (req, res, next) => {
  console.log(req.body);
  try {
    const { content, postId, parentId } = req.body;
    const userId = req.user.id;

    if (parentId) {
      const parentComment = await commentModel.findOne({
        _id: parentId,
        post: postId,
      });

      if (!parentComment) {
        return res.status(404).json({ message: "Parent comment not found" });
      }
    }

    const comment = await commentModel.create({
      content,
      user: userId,
      post: postId,
      parent: parentId || null,
    });

    if (!comment) {
      return res.status(400).json({ message: "Failed to create comment" });
    }

    await comment.populate("user", "username profilePicture");

    return res
      .status(201)
      .json({ message: "Comment created successfully", comment });
  } catch (error) {
    next(error);
  }
};

export const getCommentsByPostId = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const comments = await commentModel
      .find({ post: postId })
      .populate("user", "username profilePicture")
      .sort({ createdAt: -1 })
      .lean();

    const map = new Map();
    comments.forEach((c) => map.set(String(c._id), { ...c, replies: [] }));

    const tree = [];
    map.forEach((c) => {
      if (c.parent) map.get(String(c.parent))?.replies.push(c);
      else tree.push(c);
    });
    return res.status(200).json({ comments: tree });
  } catch (error) {
    next(error);
  }
};
