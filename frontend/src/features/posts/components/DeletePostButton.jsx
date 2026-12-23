import { usePost } from "../hooks/usePost";
import { useAuth } from "../../auth/hooks/useAuth";
import SpinLoader from "../../shared/components/SpinLoader";
import { useState } from "react";

const DeletePostButton = ({ post }) => {
  const { handleDeletePost } = usePost();
  const { user } = useAuth();

  const [isDeleting, setIsDeleting] = useState(false);

  if (!user || user.id !== post.user._id) {
    return null;
  }

  const handleDeleteClick = async () => {
    setIsDeleting(true);
    try {
      await handleDeletePost(post._id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDeleteClick}
      disabled={isDeleting}
      className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-500 transition-colors hover:bg-white/5"
    >
      {isDeleting ? (
        <SpinLoader className="mx-auto h-4 w-4 text-red-500" />
      ) : (
        "Delete"
      )}
    </button>
  );
};

export default DeletePostButton;
