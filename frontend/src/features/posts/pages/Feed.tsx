import React, { useEffect } from "react";
import "../styles/feed.scss";
import Post from "../components/Post";
import { usePost } from "../hooks/usePost";

const Feed = () => {
  const { feed, handleGetFeed, loading } = usePost();

  useEffect(() => {
    handleGetFeed();
  }, []);

  if (loading) {
    return (
      <div>
        <h1>feed loading...</h1>
      </div>
    );
  }
  return (
    <main>
      <div className="feed-container">
        {feed?.map((post: any) => (
          <Post key={post._id} post={post} />
        ))}
      </div>
    </main>
  );
};

export default Feed;
