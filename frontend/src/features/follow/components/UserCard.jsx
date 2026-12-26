import { useFollowUser } from "../hooks/useFollow";

const UserCard = ({ user }) => {
  const followMutation = useFollowUser();
  return (
    <div>
      <div className="flex items-center justify-between rounded bg-gray-800 p-1">
        <div className="flex items-center gap-2">
          <img
            className="h-10 w-10 rounded-full"
            src={user.profilePicture}
            alt={user.username}
          />
          <h3 className="text-white">{user.username}</h3>
        </div>
        <button
          disabled={followMutation.isPending}
          onClick={() => followMutation.mutate(user._id)}
          type="button"
        >
          {followMutation.isPending ? "Loading..." : "Follow"}
        </button>
      </div>
      {followMutation.isError && (
        <p role="alert" className="mt-1 text-xs text-rose-300">
          {followMutation.error.message || "Unable to follow this user."}
        </p>
      )}
    </div>
  );
};

export default UserCard;
