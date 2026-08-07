import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import Explore from "../pages/Exploare/Explore";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";
import CreateProblem from "../pages/CreateProblem/CreateProblem";
import RequireAuth from "../components/auth/RequireAuth";
import Dashboard from "../pages/Dashboard/Dashboard";
import Notifications from "../pages/Notifications/Notifications";
import Profile from "../pages/Profile/Profile";
import EditProfile from "../pages/Profile/EditProfile";
import Bookmarks from "../pages/Bookmarks/Bookmarks";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import ProblemDetails from "../pages/ProblemDetails/ProblemDetails";
import VerifyEmail from "../pages/VerifyEmail/VerifyEmail";

const AppRoutes = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Routes that render inside the main layout (show navbar) */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/forgotpassword" element={<ForgotPassword />} />

            <Route path="/problems/new" element={<RequireAuth><CreateProblem /></RequireAuth>} />
            <Route path="/problems/:problemId" element={<ProblemDetails />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
            <Route path="/profile/edit" element={<RequireAuth><EditProfile /></RequireAuth>} />
            <Route path="*" element={<NotFound />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/verify-email/:token"
              element={<VerifyEmail />}
            />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default AppRoutes;