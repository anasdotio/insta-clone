import likeModel from "../models/likes.model.js";
import postModel from "../models/post.model.js";
import imagekit from "../config/imagekit.config.js";
import postUploadQueue from "../queues/post-upload.queue.js";

export const createPost = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "An image is required" });
    }
    if (!req.file.mimetype.startsWith("image/")) {
      return res.status(400).json({ message: "Only image files are allowed" });
    }

    const post = await postModel.create({
      user: req.user.id,
      caption: req.body.caption,
      uploadStatus: "queued",
    });

    try {
      await postUploadQueue.add(
        "upload-post-image",
        {
          postId: post.id,
          image: req.file.buffer.toString("base64"),
        },
        {
          jobId: post.id,
          attempts: 3,
          backoff: { type: "exponential", delay: 1000 },
          removeOnComplete: true,
          removeOnFail: true,
        },
      );
    } catch (error) {
      await postModel.findByIdAndDelete(post.id);
      throw error;
    }

    return res.status(202).json({
      message: "Post upload queued successfully",
      data: {
        id: post.id,
        caption: post.caption,
        uploadStatus: post.uploadStatus,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getPosts = async (req, res, next) => {
  try {
    const posts = await postModel
      .find({
        user: req.user.id,
        $or: [
          { uploadStatus: "completed" },
          { uploadStatus: { $exists: false } },
        ],
      })
      .sort({ createdAt: -1 });
    if (!posts) {
      return res.status(404).json({ message: "No posts found" });
    }

    const data = posts.map((post) => ({
      id: post._id,
      user: post.user,
      caption: post.caption,
      postMedia: post.postMedia,
    }));

    return res
      .status(200)
      .json({ message: "Posts fetched successfully", data });
  } catch (err) {
    next(err);
  }
};

export const getPostStatuses = async (req, res, next) => {
  try {
    const posts = await postModel
      .find({ user: req.user.id })
      .select("caption uploadStatus uploadError postMedia createdAt")
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const data = posts.map((post) => ({
      ...post,
      uploadStatus: post.uploadStatus || "completed",
    }));

    return res
      .status(200)
      .json({ message: "Post statuses fetched successfully", data });
  } catch (err) {
    next(err);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const post = await postModel
      .findOne({
        _id: req.params.id,
        $or: [
          { uploadStatus: "completed" },
          { uploadStatus: { $exists: false } },
        ],
      })
      .populate("user", "username profilePicture")
      .lean();
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const isLiked = await likeModel.findOne({
      user: req.user.id,
      post: post._id,
    });
    const likesCount = await likeModel.countDocuments({ post: post._id });
    const data = { ...post, isLiked: Boolean(isLiked), likesCount };

    return res.status(200).json({ message: "Post fetched successfully", data });
  } catch (err) {
    next(err);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const post = await postModel.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.user.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Unauthorized to delete this post" });
    }
    if (post.postMedia?.id) {
      await imagekit.files.delete(post.postMedia.id);
    }
    await postModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (err) {
    next(err);
  }
};

export const getFeed = async (req, res, next) => {
  try {
    const posts = await Promise.all(
      (
        await postModel
          .find({
            $or: [
              { uploadStatus: "completed" },
              { uploadStatus: { $exists: false } },
            ],
          })
          .sort({ createdAt: -1 })
          .select("-createdAt -updatedAt -__v")
          .populate("user", "username profilePicture")
          .lean()
      ).map(async (post) => {
        const isLiked = await likeModel.findOne({
          user: req.user.id,
          post: post._id,
        });
        post.isLiked = !!isLiked;
        post.likesCount = await likeModel.countDocuments({ post: post._id });
        return post;
      }),
    );

    if (!posts) {
      return res.status(404).json({ message: "No posts found" });
    }

    return res
      .status(200)
      .json({ message: "Feed fetched successfully", data: posts });
  } catch (err) {
    next(err);
  }
};

export const likePost = async (req, res, next) => {
  try {
    const post = await postModel.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const like = await likeModel.findOne({
      user: req.user.id,
      post: req.params.postId,
    });

    if (like) {
      await likeModel.findByIdAndDelete(like._id);
      return res.status(200).json({ message: "Post unliked successfully" });
    }

    await likeModel.create({
      user: req.user.id,
      post: req.params.postId,
    });

    return res.status(200).json({ message: "Post liked successfully" });
  } catch (err) {
    next(err);
  }
};
