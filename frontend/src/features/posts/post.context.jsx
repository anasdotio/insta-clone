import { createContext, useState } from "react";

export const PostContext = createContext({});

const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [feed, setFeed] = useState(null);
  return (
    <PostContext.Provider
      value={{
        posts,
        loading,
        error,
        feed,
        setPosts,
        setLoading,
        setError,
        setFeed,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export default PostProvider;
