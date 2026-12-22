import React from "react";
import { useFollow } from "../hooks/useFollow";

const UserCard = ({ user }) => {
  const { loading, handleFollowUser } = useFollow();
  return (
    <div className="flex items-center justify-between  bg-gray-800 rounded p-1">
      <div className="flex items-center gap-2">
        <img
          className="w-10 h-10 rounded-full"
          src={user.profilePicture}
          alt={user.username}
        />
        <h3 className="text-white">{user.username}</h3>
      </div>
      <div>
        <button disabled={loading} onClick={() => handleFollowUser(user._id)}>
          {loading ? "Loading..." : "Follow"}
        </button>
      </div>
    </div>
  );
};

export default UserCard;
