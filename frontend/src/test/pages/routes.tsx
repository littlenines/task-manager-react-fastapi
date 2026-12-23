import { render } from "@testing-library/react"
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router"
import App from "@/App"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import Tasks from "@/pages/Tasks"
import ErrorScreen from "@/pages/ErrorScreen"
import NotFound from "@/pages/NotFound"

const Boom = () => {
  throw new Error("boom")
}

export const testRoutes: RouteObject[] = [
  {
    element: <App />,
    errorElement: <ErrorScreen />,
    children: [
      { path: "/", element: <Login /> },
      { path: "/register", element: <Register />, caseSensitive: true },
      { path: "/tasks", element: <Tasks />, caseSensitive: true },
      { path: "/boom", element: <Boom />, caseSensitive: true },
      { path: "*", element: <NotFound /> },
    ],
  },
]

export const renderRoute = (url: string) => {
  const router = createMemoryRouter(testRoutes, { initialEntries: [url] })

  return render(<RouterProvider router={router} />)
}
