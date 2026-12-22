const FollowingCard = ({ following, loading, error }) => (
  <section className="rounded-xl border border-white/10 bg-[#1c1c1c] p-4">
    <h2 className="mb-3 text-lg font-semibold text-white">Following</h2>
    {loading ? (
      <p className="text-gray-400">Loading following...</p>
    ) : error ? (
      <p className="text-red-500">Error: {error.message}</p>
    ) : following.length === 0 ? (
      <p className="text-gray-400">You are not following anyone.</p>
    ) : (
      <ul className="space-y-2">
        {following.map((user) => (
          <li
            key={user.id}
            className="rounded-lg bg-white/5 px-3 py-2 text-white"
          >
            {user.username}
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default FollowingCard;
