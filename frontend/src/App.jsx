import AppRoutes from "./AppRoutes";
import AuthProvider from "./features/auth/auth.context";
import FollowProvider from "./features/follow/follow.context";
import PostProvider from "./features/posts/post.context";

function App() {
  return (
    <>
      <AuthProvider>
        <PostProvider>
          <FollowProvider>
            <AppRoutes />
          </FollowProvider>
        </PostProvider>
      </AuthProvider>
    </>
  );
}

export default App;
