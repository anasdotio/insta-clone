import AppRoutes from "./AppRoutes";
import { AuthProvider } from "./features/auth/auth.context";
import PostProvider from "./features/posts/post.context";
import "./features/shared/global.scss";
function App() {
  return (
    <>
      <AuthProvider>
        <PostProvider>
          <AppRoutes />
        </PostProvider>
      </AuthProvider>
    </>
  );
}

export default App;
