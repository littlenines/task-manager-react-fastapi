import { createBrowserRouter, type RouteObject } from "react-router"
import App from "./App"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Tasks from "./pages/Tasks"
import ErrorScreen from "./pages/ErrorScreen"
import NotFound from "./pages/NotFound"

const styleguideRoute: RouteObject = {
  path: "/styleguide",
  caseSensitive: true,
  lazy: async () => ({ Component: (await import("@/pages/Styleguide")).default }),
}

export const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <ErrorScreen />,
    children: [
      { path: "/", element: <Login /> },
      { path: "/register", element: <Register />, caseSensitive: true },
      { path: "/tasks", element: <Tasks />, caseSensitive: true },
      ...(import.meta.env.DEV ? [styleguideRoute] : []),
      { path: "*", element: <NotFound /> },
    ],
  },
])
