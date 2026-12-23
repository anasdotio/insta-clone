import { useEffect } from "react";
import AppRoutes from "./AppRoutes";
import AuthProvider from "./features/auth/auth.context";
import { useAuth } from "./features/auth/hooks/useAuth";
import FollowProvider from "./features/follow/follow.context";
import PostProvider from "./features/posts/post.context";

function AppContent() {
  const { checkAuth } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <PostProvider>
      <FollowProvider>
        <AppRoutes />
      </FollowProvider>
    </PostProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
