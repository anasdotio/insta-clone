import { Link } from "react-router-dom";
import { usePostStatuses } from "../hooks/usePost";

const statusStyles = {
  queued: "bg-amber-400/10 text-amber-300",
  processing: "bg-sky-400/10 text-sky-300",
  completed: "bg-emerald-400/10 text-emerald-300",
  failed: "bg-rose-400/10 text-rose-300",
};

const PostStatuses = () => {
  const { data: posts = [], isPending, isError, error, refetch } =
    usePostStatuses();

  return (
    <main className="min-h-screen bg-[#141414] px-4 py-8 text-[#f5f5f5] sm:px-6">
      <section className="mx-auto w-full max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-300">
              Upload activity
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Post status
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Posts appear in your feed once their images finish uploading.
            </p>
          </div>
          <Link
            to="/"
            className="rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
          >
            Back to feed
          </Link>
        </div>

        {isError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-300"
          >
            <p>{error.message || "Unable to load post statuses."}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-2 font-semibold underline underline-offset-2"
            >
              Try again
            </button>
          </div>
        )}

        {isPending ? (
          <p role="status" className="py-8 text-center text-zinc-400">
            Loading post statuses...
          </p>
        ) : !isError && posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-14 text-center">
            <h2 className="text-lg font-semibold">No posts yet</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Create a post to see its upload progress here.
            </p>
            <Link
              to="/create"
              className="mt-5 inline-flex rounded-lg bg-fuchsia-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-fuchsia-400"
            >
              Create a post
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {posts.map((post) => {
              const status = post.uploadStatus || "completed";
              const statusClass =
                statusStyles[status] || statusStyles.processing;

              return (
                <li
                  key={post._id}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#1c1c1c] p-4"
                >
                  {post.postMedia?.imgUrl ? (
                    <img
                      src={post.postMedia.imgUrl}
                      alt=""
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-xs text-zinc-500"
                    >
                      Image
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {post.caption || "Untitled post"}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {new Date(post.createdAt).toLocaleString()}
                    </p>
                    {status === "failed" && post.uploadError && (
                      <p className="mt-2 text-sm text-rose-300">
                        {post.uploadError}
                      </p>
                    )}
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass}`}
                  >
                    {status}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
};

export default PostStatuses;
