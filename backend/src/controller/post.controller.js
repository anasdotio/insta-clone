import ImageKit, { toFile } from "@imagekit/nodejs";
import jwt from "jsonwebtoken";
import likeModel from "../models/likes.model.js";

import postModel from "../models/post.model.js";

const client = new ImageKit({
  privateKey: "private_hOOJhqlo7ijM374gbt+xiFyfoIQ=",
});

export const createPost = async (req, res, next) => {
  const response = await client.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: req.file.originalname + "-" + Date.now(),
    folder: "insta-clone",
  });

  if (!response) {
    return res.status(500).json({ message: "Failed to upload image" });
  }

  const post = await postModel.create({
    user: req.user.id,
    caption: req.body.caption,
    postMedia: {
      imgUrl: response.url,
      id: response.fileId,
    },
  });

  const data = {
    id: post._id,
    user: post.user,
    caption: post.caption,
    postMedia: post.postMedia,
  };

  return res.status(200).json({ message: "Post created successfully", data });
};

export const getPosts = async (req, res, next) => {
  try {
    const posts = await postModel
      .find({ user: req.user.id })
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

export const getPostById = async (req, res, next) => {
  try {
    const post = await postModel
      .findById(req.params.id)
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
    await client.files.delete(post.postMedia.id);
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
          .find()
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
