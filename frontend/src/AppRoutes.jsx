import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Feed from "./features/posts/pages/Feed";
import CreatePost from "./features/posts/pages/CreatePost";
import PostStatuses from "./features/posts/pages/PostStatuses";
import CommentPage from "./features/comments/pages/CommentPage";
import Protected from "./features/shared/components/Protected";

const AppRouteContent = () => {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <>
      <Routes location={backgroundLocation || location}>
        <Route
          path="/"
          element={
            <Protected>
              <Feed />
            </Protected>
          }
        />
        <Route
          path="/create"
          element={
            <Protected>
              <CreatePost />
            </Protected>
          }
        />
        <Route
          path="/posts/status"
          element={
            <Protected>
              <PostStatuses />
            </Protected>
          }
        />
        <Route
          path="/p/:postId"
          element={
            <Protected>
              <CommentPage />
            </Protected>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      {backgroundLocation && (
        <Routes>
          <Route
            path="/p/:postId"
            element={
              <Protected>
                <CommentPage />
              </Protected>
            }
          />
        </Routes>
      )}
    </>
  );
};

const AppRoutes = () => (
  <BrowserRouter>
    <AppRouteContent />
  </BrowserRouter>
);

export default AppRoutes;
