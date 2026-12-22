import { useContext } from "react";

import { PostContext } from "../post.context";
import { createPost, getFeed } from "../services/post.api";

export const usePost = () => {
  const { loading, setLoading, feed, post, setFeed, setError } =
    useContext(PostContext);

  const handleGetFeed = async () => {
    setLoading(true);
    const data = await getFeed();
    console.log(data.data);
    setFeed(data.data);
    setLoading(false);
  };

  const handleCreatePost = async (post: any) => {
    setLoading(true);
    const data = await createPost(post);
    console.log(data);
    setLoading(false);
  };

  return {
    loading,
    feed,
    post,
    handleGetFeed,
    handleCreatePost,
  };
};
