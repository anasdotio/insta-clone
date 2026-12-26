import { useAuth } from "../../auth/hooks/useAuth";
import { Navigate } from "react-router-dom";

const Protected = ({ children }) => {
  const { user, initializing, authError, refetchUser } = useAuth();

  if (initializing) {
    return <div role="status">Checking your session...</div>;
  }

  if (authError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#141414] px-6 text-center text-white">
        <div>
          <p role="alert" className="text-sm text-rose-300">
            {authError.message || "Unable to check your session."}
          </p>
          <button
            type="button"
            onClick={() => refetchUser()}
            className="mt-4 rounded-full bg-white/10 px-4 py-2 text-sm transition hover:bg-white/15"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default Protected;
