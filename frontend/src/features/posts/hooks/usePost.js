import { useContext } from "react";
import { PostContext } from "../post.context";
import {
  createPostApi,
  deletePostApi,
  getFeedApi,
  likePostApi,
} from "../services/post.api";

export const usePost = () => {
  const { loading, error, feed, setFeed, setPosts, setLoading, setError } =
    useContext(PostContext);

  const handleFeed = async () => {
    setLoading(true);
    setError(null);
    const response = await getFeedApi();
    console.log("Get Feed API response:", response.data);
    setFeed(response.data);
    setLoading(false);
  };

  const handleDeletePost = async (postId) => {
    setLoading(true);
    setError(null);
    try {
      await deletePostApi(postId);
      setFeed((prevFeed) => prevFeed.filter((post) => post._id !== postId));
    } catch (requestError) {
      setError(
        requestError?.response?.data?.message ||
          requestError?.message ||
          "Unable to delete post.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      return await createPostApi(formData);
    } catch (requestError) {
      setError(
        requestError?.response?.data?.message ||
          requestError?.message ||
          "Unable to create post.",
      );
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleLikePost = async (postId) => {
    setError(null);
    const previousFeed = feed; // Store the previous feed state

    setFeed((prevFeed) =>
      prevFeed.map((post) =>
        post._id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likesCount: post.isLiked
                ? post.likesCount - 1
                : post.likesCount + 1,
            }
          : post,
      ),
    );

    try {
      const response = await likePostApi(postId);
      console.log("Like Post API response:", response.data);
    } catch (requestError) {
      // Revert the feed state to the previous state in case of an error
      setFeed(previousFeed);
      setError(
        requestError?.response?.data?.message ||
          requestError?.message ||
          "Unable to like post.",
      );
      return null;
    }
  };

  return {
    loading,
    error,
    feed,
    handleFeed,
    handleDeletePost,
    handleCreatePost,
    handleLikePost,
  };
};
