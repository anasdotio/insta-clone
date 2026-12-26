// comment apis using axios instance http

import http from "../../shared/http";

export const createComment = async (commentData) => {
  return await http.post("/comments", commentData);
};

export const getCommentsByPostId = async (postId) => {
  return await http.get(`/comments/post/${postId}`);
};