const FollowersCard = ({ followers, loading, error }) => (
  <section className="rounded-xl border border-white/10 bg-[#1c1c1c] p-4">
    <h2 className="mb-3 text-lg font-semibold text-white">Followers</h2>
    {loading ? (
      <p className="text-gray-400">Loading followers...</p>
    ) : error ? (
      <p className="text-red-500">Error: {error.message}</p>
    ) : followers.length === 0 ? (
      <p className="text-gray-400">You have no followers yet.</p>
    ) : (
      <ul className="space-y-2">
        {followers.map((user) => (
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

export default FollowersCard;
