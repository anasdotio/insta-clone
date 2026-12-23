import { usePost } from "../hooks/usePost";
import { useAuth } from "../../auth/hooks/useAuth";
import SpinLoader from "../../shared/components/SpinLoader";

const DeletePostButton = ({ post }) => {
  const { handleDeletePost, loading } = usePost();
  const { user } = useAuth();

  if (!user || user.id !== post.user._id) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => handleDeletePost(post._id)}
      disabled={loading}
      className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-500 transition-colors hover:bg-white/5"
    >
      {loading ? (
        <SpinLoader className="mx-auto h-4 w-4 text-red-500" />
      ) : (
        "Delete"
      )}
    </button>
  );
};

export default DeletePostButton;
