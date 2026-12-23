import React, { useEffect } from "react";
import { useFollow } from "../hooks/useFollow";
import FollowersCard from "../components/FollowersCard";
import FollowingCard from "../components/FollowingCard";
import OtherUsersCard from "../components/OtherUsersCard";
import { useAuth } from "../../auth/hooks/useAuth";

const FollowSideBar = () => {
  const { user } = useAuth();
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
      {user && (
        <section
          aria-label="Your profile"
          className="rounded-2xl border border-white/10 bg-[#1c1c1c] p-4"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
            Your profile
          </p>
          <div className="flex items-center gap-3">
            {user.profilePicture ? (
              <img
                className="h-12 w-12 rounded-full border border-white/10 object-cover"
                src={user.profilePicture}
                alt=""
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-400/15 text-lg font-semibold text-fuchsia-200"
              >
                {user.username?.charAt(0).toUpperCase() || "U"}
              </div>
            )}
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-white">
                {user.username}
              </h2>
              <p className="truncate text-xs text-zinc-400">{user.email}</p>
            </div>
          </div>
          {user.bio && (
            <p className="mt-3 text-sm text-zinc-300">{user.bio}</p>
          )}
        </section>
      )}
      <FollowersCard followers={followers} loading={loading} error={error} />
      <FollowingCard following={following} loading={loading} error={error} />
      <OtherUsersCard users={otherUser} loading={loading} error={error} />
    </div>
  );
};

export default FollowSideBar;
