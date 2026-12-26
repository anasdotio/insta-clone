import { Link } from "react-router-dom";

const FeedHeader = () => {
  return (
    <header className="mb-8 flex items-end justify-between border-b border-white/10 pb-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-300">
          Your community
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Feed
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Catch up on what people are sharing.
        </p>
      </div>
      <Link
        to="/posts/status"
        className="rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
      >
        Post status
      </Link>
    </header>
  );
};

export default FeedHeader;
