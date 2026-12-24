import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import MainLayout from "./MainLayout/MainLayout";
import Feed from "./Pages/Feed/Feed";
import Profile from "./Pages/Profile/Profile";
import Notifications from "./Pages/Notifications/Notifications";
import AuthLayout from "./AuthLayout/AuthLayout";
import { Toaster } from "react-hot-toast";
import { AuthContextProvider } from "./Context/AuthContext";
import { ProtectedRouting } from "./ProtectedRouting/ProtectedRouting";
import Settings from "./Pages/Settings/Settings";
import Suggestions from "./Pages/Suggestions/Suggestions";
import PostDetails from "./Pages/PostDetails/PostDetails";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function App() {
  const Router = createBrowserRouter([
    {
      path: "",
      element: <MainLayout />,
      errorElement: (
        <ProtectedRouting>
          <Feed />
        </ProtectedRouting>
      ),
      children: [
        {
          path: "",
          element: (
            <ProtectedRouting>
              <Feed />
            </ProtectedRouting>
          ),
        },
        {
          path: "feed",
          element: (
            <ProtectedRouting>
              <Feed />
            </ProtectedRouting>
          ),
        },
        {
          path: "/profile",
          element: (
            <ProtectedRouting>
              <Profile />{" "}
            </ProtectedRouting>
          ),
        },
        {
          path: "/profile/:userId",
          element: (
            <ProtectedRouting>
              <Profile />{" "}
            </ProtectedRouting>
          ),
        },
        {
          path: "notifications",
          element: (
            <ProtectedRouting>
              <Notifications />
            </ProtectedRouting>
          ),
        },
        {
          path: "suggestions",
          element: (
            <ProtectedRouting>
              <Suggestions />
            </ProtectedRouting>
          ),
        },
        {
          path: "Settings",
          element: (
            <ProtectedRouting>
              <Settings />
            </ProtectedRouting>
          ),
        },
        {
          path: "/post-details/:postId",
          element: (
            <ProtectedRouting>
              <PostDetails />
            </ProtectedRouting>
          ),
        },
      ],
    },
    {
      path: "auth",
      element: <AuthLayout />,
    },
    {
      path: "auth/sign-up",
      element: <Navigate to="/auth" replace />,
    },
    {
      path: "auth/login",
      element: <Navigate to="/auth" replace />,
    },
    {
      path: "*",
      element: (
        <ProtectedRouting>
          <Feed />
        </ProtectedRouting>
      ),
    },
  ]);

  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthContextProvider>
          <ReactQueryDevtools initialIsOpen={false} />
          <Toaster />
          <RouterProvider router={Router} />
        </AuthContextProvider>
      </QueryClientProvider>
    </>
  );
}
