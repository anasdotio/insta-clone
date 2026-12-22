import userModel from "../models/user.model.js";
import followModel from "../models/follow.model.js";

export const followUser = async (req, res, next) => {
  try {
    const followeeId = req.params.id;
    const followerId = req.user.id;

    const followee = await userModel.findById(followeeId);
    if (!followee) {
      return res.status(404).json({ message: "User not found" });
    }

    await followModel.create({
      follower: followerId,
      following: followeeId,
    });
    res
      .status(201)
      .json({ message: `You are now following ${followee.username}` });
  } catch (err) {
    next(err);
  }
};

export const followingList = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const following = await followModel
      .find({ follower: userId })
      .populate("following", "username email");

    if (!following) {
      return res.status(404).json({ message: "No following found" });
    }

    const data = following.map((follow) => ({
      id: follow.following._id,
      username: follow.following.username,
      email: follow.following.email,
    }));

    return res
      .status(200)
      .json({ message: "Following list fetched successfully", data });
  } catch (err) {
    next(err);
  }
};

export const followersList = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const followers = await followModel
      .find({ following: userId })
      .populate("follower", "username email");

    if (!followers) {
      return res.status(404).json({ message: "No followers found" });
    }

    const data = followers.map((follow) => ({
      id: follow.follower._id,
      username: follow.follower.username,
      email: follow.follower.email,
    }));

    return res
      .status(200)
      .json({ message: "Followers list fetched successfully", data });
  } catch (err) {
    next(err);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await userModel.find({}).sort({ createdAt: -1 });
    if (!users) {
      return res.status(404).json({ message: "No users found" });
    }
    return res
      .status(200)
      .json({ message: "Users fetched successfully", data: users });
  } catch (err) {
    next(err);
  }
};
