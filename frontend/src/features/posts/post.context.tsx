import React, { createContext, useState } from "react";

export const PostContext = createContext({});

const PostProvider = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(false);
  const [Post, setPost] = useState(null);
  const [error, setError] = useState(null);
  const [feed, setFeed] = useState(null);
  return (
    <PostContext.Provider
      value={{ loading, setLoading, error, setError, feed, setFeed }}
    >
      {children}
    </PostContext.Provider>
  );
};

export default PostProvider;
