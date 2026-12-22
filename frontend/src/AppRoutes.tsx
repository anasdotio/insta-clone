import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./features/auth/pages/Login";
import RegisterForm from "./features/auth/pages/Register";
import Feed from "./features/posts/pages/Feed";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/*auth routes*/}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/" element={<Feed />} />

        {/*post routes*/}
        {/*<Route path="/feed" element={<Feed />} />*/}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
