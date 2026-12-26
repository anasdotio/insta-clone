import { useLikePost } from "../hooks/usePost";
import { useLocation, useNavigate } from "react-router-dom";
import DeletePostButton from "./DeletePostButton";

const Post = ({ post }) => {
  const likeMutation = useLikePost();
  const navigate = useNavigate();
  const location = useLocation();

  const openComments = () => {
    navigate(`/p/${post._id}`, {
      state: { post, backgroundLocation: location },
    });
  };

  return (
    <article
      key={post._id}
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#1c1c1c] shadow-xl shadow-black/20"
    >
      <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
        <img
          className="h-11 w-11 rounded-full border-2 border-fuchsia-400/80 object-cover p-0.5"
          src={post.user.profilePicture}
          alt={post.user.username}
        />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold text-white">
            {post.user.username}
          </h2>
          <p className="text-xs text-zinc-400">Shared a post</p>
        </div>
        <div className="group relative">
          <button
            type="button"
            aria-label="Post options"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <circle cx="5" cy="12" r="1.7" />
              <circle cx="12" cy="12" r="1.7" />
              <circle cx="19" cy="12" r="1.7" />
            </svg>
          </button>
          <div className="invisible absolute right-0 top-full z-10 mt-2 w-48 translate-y-1 rounded-xl border border-white/10 bg-[#242424] p-1.5 opacity-0 shadow-xl shadow-black/40 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <DeletePostButton post={post} />
            <button>report</button>
          </div>
        </div>
      </div>

      <img
        className="block max-h-[680px] w-full bg-black object-contain"
        src={post.postMedia.imgUrl}
        alt={`Post by ${post.user.username}`}
      />

      <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
        <button
          onClick={() => likeMutation.mutate(post._id)}
          disabled={likeMutation.isPending}
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/10"
        >
          <span
            aria-hidden="true"
            className={post.isLiked ? "text-rose-400" : "text-zinc-300"}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.9A4.5 4.5 0 0 1 20 10c0 6.1-8 11-8 11Z" />
            </svg>
          </span>
          {/*{post.isLiked ? "Unlike" : "Like"}*/}
        </button>
        <button
          type="button"
          onClick={openComments}
          aria-label="Open comments"
          className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-zinc-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"
            />
          </svg>
          Comment
        </button>
        <span className="text-sm text-zinc-400">
          {post.likesCount} {post.likesCount === 1 ? "like" : "likes"}
        </span>
      </div>
      {likeMutation.isError && (
        <p role="alert" className="px-5 pb-3 text-sm text-rose-300">
          {likeMutation.error.message || "Unable to update your like."}
        </p>
      )}
    </article>
  );
};

export default Post;
