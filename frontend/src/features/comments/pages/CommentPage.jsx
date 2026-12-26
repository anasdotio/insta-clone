import { useLocation, useNavigate, useParams } from "react-router-dom";
import CommentModal from "../components/CommentModal";
import { useLikePost, usePostById } from "../../posts/hooks/usePost";

const CommentPage = () => {
  const { postId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const statePost =
    String(location.state?.post?._id) === postId ? location.state.post : null;
  const postQuery = usePostById(postId, statePost);
  const likeMutation = useLikePost();
  const post = postQuery.data;

  const closeComments = () => {
    if (location.state?.backgroundLocation) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (!post) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#141414] px-6 text-center text-white">
        <div>
          <h1 className="text-xl font-semibold">
            {postQuery.isPending ? "Loading post..." : "Post unavailable"}
          </h1>
          {postQuery.isError && (
            <p role="alert" className="mt-2 text-sm text-rose-300">
              {postQuery.error.message || "Unable to load this post."}
            </p>
          )}
          {!postQuery.isPending && (
            <button
              type="button"
              onClick={() => postQuery.refetch()}
              className="mt-5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/15"
            >
              Try again
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="ml-3 mt-5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/15"
          >
            Back to feed
          </button>
        </div>
      </main>
    );
  }

  return (
    <CommentModal
      post={post}
      isLiking={likeMutation.isPending}
      likeError={likeMutation.error}
      onLike={() => likeMutation.mutate(post._id)}
      onClose={closeComments}
    />
  );
};

export default CommentPage;
