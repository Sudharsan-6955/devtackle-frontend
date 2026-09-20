import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import RequireAuth from "../components/auth/RequireAuth";
import PageLoader from "../components/common/PageLoader";

// Lazy loaded pages
const Explore = lazy(() =>
  import("../pages/Exploare/Explore")
);

const ProblemDetails = lazy(() =>
  import("../pages/ProblemDetails/ProblemDetails")
);

const Login = lazy(() =>
  import("../pages/Login/Login")
);

const Register = lazy(() =>
  import("../pages/Register/Register")
);

const ForgotPassword = lazy(() =>
  import("../pages/ForgotPassword/ForgotPassword")
);

const ResetPassword = lazy(() =>
  import("../pages/ResetPassword/ResetPassword")
);

const VerifyEmail = lazy(() =>
  import("../pages/VerifyEmail/VerifyEmail")
);

const OAuthCallback = lazy(() =>
  import("../pages/Auth/OAuthCallback")
);

const SetUsername = lazy(() =>
  import("../pages/Auth/SetUsername")
);

const CreateProblem = lazy(() =>
  import("../pages/CreateProblem/CreateProblem")
);

const Dashboard = lazy(() =>
  import("../pages/Dashboard/Dashboard")
);

const Notifications = lazy(() =>
  import("../pages/Notifications/Notifications")
);

const Profile = lazy(() =>
  import("../pages/Profile/Profile")
);

const EditProfile = lazy(() =>
  import("../pages/Profile/EditProfile")
);

const Bookmarks = lazy(() =>
  import("../pages/Bookmarks/Bookmarks")
);

const NotFound = lazy(() =>
  import("../pages/NotFound/NotFound")
);

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>

          <Route element={<MainLayout />}>

            {/* Home - eagerly loaded */}
            <Route path="/" element={<Home />} />

            {/* Public */}
            <Route
              path="/explore"
              element={<Explore />}
            />

            <Route
              path="/forgotpassword"
              element={<ForgotPassword />}
            />

            <Route
              path="/forgot-password"
              element={<ForgotPassword />}
            />

            <Route
              path="/reset-password/:token"
              element={<ResetPassword />}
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

            <Route
              path="/auth/callback"
              element={<OAuthCallback />}
            />

            {/* Protected */}
            <Route
              path="/set-username"
              element={
                <RequireAuth>
                  <SetUsername />
                </RequireAuth>
              }
            />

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
            <Route
              path="*"
              element={<NotFound />}
            />

          </Route>

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;