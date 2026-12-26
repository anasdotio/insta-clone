import { useAuth } from "../../auth/hooks/useAuth";
import SpinLoader from "../../shared/components/SpinLoader";
import { useDeletePost } from "../hooks/usePost";

const DeletePostButton = ({ post }) => {
  const deleteMutation = useDeletePost();
  const { user } = useAuth();

  if (!user || user.id !== post.user._id) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => deleteMutation.mutate(post._id)}
        disabled={deleteMutation.isPending}
        className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-500 transition-colors hover:bg-white/5 disabled:opacity-50"
      >
        {deleteMutation.isPending ? (
          <SpinLoader className="mx-auto h-4 w-4 text-red-500" />
        ) : (
          "Delete"
        )}
      </button>
      {deleteMutation.isError && (
        <p role="alert" className="px-3 py-2 text-xs text-rose-300">
          {deleteMutation.error.message || "Unable to delete this post."}
        </p>
      )}
    </>
  );
};

export default DeletePostButton;
