import http from "../../shared/http";

export const getFeedApi = async () => {
  const response = await http.get("/posts/feed");
  console.log("Get Feed API response:", response.data);
  return response.data;
};

export const getPostByIdApi = async (postId) => {
  const response = await http.get(`/posts/${postId}`);
  return response.data;
};

export const createPostApi = async (formData) => {
  const response = await http.post("/posts", formData);
  return response.data;
};

export const getPostStatusesApi = async () => {
  const response = await http.get("/posts/status");
  return response.data;
};

export const deletePostApi = async (postId) => {
  const response = await http.delete(`/posts/${postId}`);
  console.log("Delete Post API response:", response.data);
  return response.data;
};

export const likePostApi = async (postId) => {
  const response = await http.post(`/posts/${postId}/like`);
  console.log("Like Post API response:", response.data);
  return response.data;
};
