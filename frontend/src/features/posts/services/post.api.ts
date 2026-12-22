import axios from "axios";

const postApi = axios.create({
  baseURL: "http://localhost:3000/api/posts",
  withCredentials: true,
});

export const getFeed = async () => {
  const response = await postApi.get("/feed");
  return response.data;
};

export const createPost = async (post: any) => {
  const response = await postApi.post("/");
  return response.data;
};
