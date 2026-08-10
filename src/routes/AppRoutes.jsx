import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import Explore from "../pages/Exploare/Explore";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";
import CreateProblem from "../pages/CreateProblem/CreateProblem";
import RequireAuth from "../components/auth/RequireAuth";
import Notifications from "../pages/Notifications/Notifications";
import Profile from "../pages/Profile/Profile";
import EditProfile from "../pages/Profile/EditProfile";
import Bookmarks from "../pages/Bookmarks/Bookmarks";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import ProblemDetails from "../pages/ProblemDetails/ProblemDetails";
import VerifyEmail from "../pages/VerifyEmail/VerifyEmail";
import PageLoader from "../components/common/PageLoader";


const Dashboard = lazy(() =>
  import("../pages/Dashboard/Dashboard")
);


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>

          <Route element={<MainLayout />}>

            <Route path="/" element={<Home />} />

            {/* Public */}
            <Route path="/explore" element={<Explore />} />

            <Route
              path="/forgotpassword"
              element={<ForgotPassword />}
            />

            <Route
              path="/problems/:problemId"
              element={<ProblemDetails />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/verify-email/:token"
              element={<VerifyEmail />}
            />

            {/* Protected */}
            <Route
              path="/problems/new"
              element={
                <RequireAuth>
                  <CreateProblem />
                </RequireAuth>
              }
            />

            <Route
              path="/dashboard"
              element={
                <RequireAuth>
                  <Dashboard />
                </RequireAuth>
              }
            />

            <Route
              path="/notifications"
              element={
                <RequireAuth>
                  <Notifications />
                </RequireAuth>
              }
            />

            <Route
              path="/bookmarks"
              element={
                <RequireAuth>
                  <Bookmarks />
                </RequireAuth>
              }
            />

            <Route
              path="/profile"
              element={
                <RequireAuth>
                  <Profile />
                </RequireAuth>
              }
            />

            <Route
              path="/profile/edit"
              element={
                <RequireAuth>
                  <EditProfile />
                </RequireAuth>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />

          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;