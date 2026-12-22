import React, { useEffect } from "react";
import { useFollow } from "../hooks/useFollow";
import FollowersCard from "../components/FollowersCard";
import FollowingCard from "../components/FollowingCard";
import OtherUsersCard from "../components/OtherUsersCard";

const FollowSideBar = () => {
  const {
    loading,
    error,
    following,
    followers,
    handleGetFollowLists,
    otherUser,
  } = useFollow();

  useEffect(() => {
    handleGetFollowLists();
  }, []);
  return (
    <div className="w-70 p-1 flex-shrink-0 sticky top-0 h-screen flex flex-col gap-4">
      <FollowersCard followers={followers} loading={loading} error={error} />
      <FollowingCard following={following} loading={loading} error={error} />
      <OtherUsersCard users={otherUser} loading={loading} error={error} />
    </div>
  );
};

export default FollowSideBar;
