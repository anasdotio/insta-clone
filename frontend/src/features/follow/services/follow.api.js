import http from "../../shared/http";

export const followUserApi = async (userId) => {
  const response = await http.post(`/users/${userId}/follow`);
  console.log("Follow User API response:", response.data);
  return response.data;
};

export const followingUserApi = async () => {
  const response = await http.get(`/users/following`);
  console.log("Following User API response:", response.data);
  return response.data;
};

export const followersUserApi = async () => {
  const response = await http.get(`/users/followers`);
  console.log("Followers API response:", response.data);
  return response.data;
};

export const otherUserApi = async () => {
  const response = await http.get(`/users`);
  console.log("Other User API response:", response.data);
  return response.data;
};

export const followApi = async (userId) => {
  const response = await http.post(`/users/${userId}/follow`);
  console.log("Follow API response:", response.data);
  return response.data;
};
