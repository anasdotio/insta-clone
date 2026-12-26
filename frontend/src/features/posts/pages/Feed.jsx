import { useFeed } from "../hooks/usePost";
import Post from "../components/Post";
import FeedHeader from "../components/FeedHeader";
import FollowSideBar from "../../follow/pages/FollowSideBar";

const Feed = () => {
  const { data: feed = [], isPending, error, refetch } = useFeed();

  return (
    <main className="min-h-screen bg-[#141414]  text-[#f5f5f5]  flex ">
      <FollowSideBar />
      <div className="mx-auto w-full max-w-xl flex flex-col  flex-1">
        <FeedHeader />
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-300"
          >
            <p>{error.message || "Unable to load your feed."}</p>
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
          <div className="flex flex-col gap-8" aria-label="Loading feed">
            {[0, 1].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <div className="flex items-center gap-3 p-4">
                  <div className="h-10 w-10 animate-pulse rounded-full bg-white/10" />
                  <div className="h-3 w-28 animate-pulse rounded bg-white/10" />
                </div>
                <div className="aspect-square animate-pulse bg-white/[0.06]" />
              </div>
            ))}
          </div>
        ) : error ? null : feed.length > 0 ? (
          <section className="flex flex-col gap-8" aria-label="Recent posts">
            {feed.map((post) => (
              <Post key={post._id} post={post} />
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-14 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-400/10 text-xl text-fuchsia-300">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-white">
              Your feed is quiet
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              There are no posts to show right now.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Feed;
