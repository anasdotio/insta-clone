import { createContext, useState } from "react";

export const FollowContext = createContext({});

const FollowProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [following, setFollowing] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [otherUser, setOtherUser] = useState([]);
  return (
    <FollowContext.Provider
      value={{
        loading,
        error,
        following,
        followers,
        otherUser,
        setOtherUser,
        setLoading,
        setError,
        setFollowing,
        setFollowers,
      }}
    >
      {children}
    </FollowContext.Provider>
  );
};

export default FollowProvider;
