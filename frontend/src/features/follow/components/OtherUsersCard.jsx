import UserCard from "./UserCard";

const OtherUsersCard = ({ users, loading, error }) => (
  <section className="rounded-xl border border-white/10 bg-[#1c1c1c] p-4">
    <h2 className="mb-3 text-lg font-semibold text-white">Other Users</h2>
    {loading ? (
      <p className="text-gray-400">Loading...</p>
    ) : error ? (
      <p className="text-red-500">Error: {error.message}</p>
    ) : users.length === 0 ? (
      <p className="text-gray-400">No other users found.</p>
    ) : (
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id}>
            <UserCard user={user} />
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default OtherUsersCard;
