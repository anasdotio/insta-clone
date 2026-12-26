import { useEffect, useState } from "react";
import { useComment } from "../hooks/useComment";

const CommentModal = ({
  post,
  isLiking,
  likeError,
  onLike,
  onClose,
}) => {
  const {
    comments,
    commentsLoading,
    commentsError,
    refetchComments,
    createComment,
    creatingComment,
    createError,
  } = useComment(post._id);
  const [commentText, setCommentText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const addComment = (event) => {
    event.preventDefault();
    const text = commentText.trim();
    if (!text) return;

    createComment(
      { content: text, postId: post._id },
      { onSuccess: () => setCommentText("") },
    );
  };

  const addReply = (event, parentId) => {
    event.preventDefault();
    const content = replyText.trim();
    if (!content) return;

    createComment(
      { content, postId: post._id, parentId },
      {
        onSuccess: () => {
          setReplyText("");
          setReplyingTo(null);
        },
      },
    );
  };

  const renderComment = (comment, key, depth = 0) => {
    const commentId = String(comment._id || key);
    const replies = Array.isArray(comment.replies) ? comment.replies : [];

    return (
      <li key={key} className="flex gap-3">
        <img
          className="h-9 w-9 shrink-0 rounded-full bg-white/10 object-cover"
          src={comment.user?.profilePicture || post.user.profilePicture}
          alt=""
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-6 text-zinc-200">
            <span className="mr-2 font-semibold text-white">
              {comment.user?.username || "user"}
            </span>
            {comment.text || comment.content}
          </p>
          <button
            type="button"
            onClick={() => {
              setReplyingTo(commentId);
              setReplyText("");
            }}
            disabled={creatingComment}
            className="mt-1 text-xs font-semibold text-zinc-400 transition hover:text-fuchsia-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
          >
            Reply
          </button>

          {replyingTo === commentId && (
            <form
              onSubmit={(event) => addReply(event, commentId)}
              className="mt-3 flex items-center gap-3 border-b border-white/10 pb-2"
            >
              <input
                autoFocus
                type="text"
                value={replyText}
                onChange={(event) => setReplyText(event.target.value)}
                placeholder={`Reply to ${comment.user?.username || "user"}...`}
                aria-label={`Reply to ${comment.user?.username || "user"}`}
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
              <button
                type="submit"
                disabled={!replyText.trim() || creatingComment}
                className="text-xs font-semibold text-fuchsia-300 transition hover:text-fuchsia-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {creatingComment ? "Sending..." : "Reply"}
              </button>
            </form>
          )}

          {replies.length > 0 && (
            <ul
              className={`mt-3 space-y-4 border-l border-white/10 pl-4 ${
                depth === 0 ? "sm:ml-1 sm:pl-5" : ""
              }`}
            >
              {replies.map((reply, index) =>
                renderComment(
                  reply,
                  reply._id || `${commentId}-reply-${index}`,
                  depth + 1,
                ),
              )}
            </ul>
          )}
        </div>
      </li>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={`Comments on ${post.user.username}'s post`}
        className="relative flex max-h-[min(820px,92vh)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1c1c1c] shadow-2xl shadow-black/50 md:flex-row"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close comments"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 md:hidden"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="flex min-h-0 items-center justify-center bg-black md:min-h-[560px] md:flex-1">
          <img
            className="max-h-[38vh] w-full object-contain md:max-h-[80vh]"
            src={post.postMedia.imgUrl}
            alt={`Post by ${post.user.username}`}
          />
        </div>

        <div className="flex min-h-0 flex-col md:w-[390px] md:shrink-0">
          <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <img
              className="h-9 w-9 rounded-full object-cover"
              src={post.user.profilePicture}
              alt=""
            />
            <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">
              {post.user.username}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comments"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 md:flex"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            <div className="mb-5 flex gap-3">
              <img
                className="h-9 w-9 shrink-0 rounded-full object-cover"
                src={post.user.profilePicture}
                alt=""
              />
              <p className="text-sm leading-6 text-zinc-200">
                <span className="mr-2 font-semibold text-white">
                  {post.user.username}
                </span>
                {post.caption}
              </p>
            </div>

            {commentsLoading ? (
              <p role="status" className="py-8 text-center text-sm text-zinc-400">
                Loading comments...
              </p>
            ) : commentsError ? (
              <div className="py-8 text-center">
                <p role="alert" className="text-sm text-rose-300">
                  {commentsError.message || "Unable to load comments."}
                </p>
                <button
                  type="button"
                  onClick={() => refetchComments()}
                  className="mt-3 text-sm font-semibold text-fuchsia-300"
                >
                  Try again
                </button>
              </div>
            ) : comments.length ? (
              <ul className="space-y-5">
                {comments.map((comment, index) =>
                  renderComment(comment, comment._id || `comment-${index}`),
                )}
              </ul>
            ) : (
              <div className="flex h-full min-h-36 flex-col items-center justify-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-zinc-200">
                  <svg
                    aria-hidden="true"
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-white">
                  No comments yet
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Start the conversation.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-white/10">
            {createError && (
              <p role="alert" className="px-4 pt-3 text-sm text-rose-300">
                {createError.message || "Unable to send your comment."}
              </p>
            )}
            {likeError && (
              <p role="alert" className="px-4 pt-3 text-sm text-rose-300">
                {likeError.message || "Unable to update your like."}
              </p>
            )}
            <div className="flex items-center gap-4 px-4 py-3">
              <button
                type="button"
                onClick={onLike}
                disabled={isLiking}
                aria-label={post.isLiked ? "Unlike post" : "Like post"}
                className="rounded-full text-zinc-200 transition hover:scale-110 hover:text-rose-400 disabled:opacity-50"
              >
                <svg
                  aria-hidden="true"
                  className={`h-6 w-6 ${post.isLiked ? "text-rose-400" : ""}`}
                  viewBox="0 0 24 24"
                  fill={post.isLiked ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
                  />
                </svg>
              </button>
              <span className="text-sm font-semibold text-white">
                {post.likesCount} {post.likesCount === 1 ? "like" : "likes"}
              </span>
            </div>
            <form
              onSubmit={addComment}
              className="flex items-center gap-3 border-t border-white/10 px-4 py-3"
            >
              <input
                type="text"
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                placeholder="Add a comment..."
                aria-label="Add a comment"
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
              <button
                type="submit"
                disabled={!commentText.trim() || creatingComment}
                className="text-sm font-semibold text-fuchsia-300 transition hover:text-fuchsia-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {creatingComment ? "Posting..." : "Post"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommentModal;
