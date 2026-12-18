import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router"
import Tasks from "./pages/Tasks"
import Login from "./pages/Login"
import Register from "./pages/Register"

const Styleguide = import.meta.env.DEV ? lazy(() => import("@/pages/Styleguide")) : null

function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/tasks" element={<Tasks/>} />
        {Styleguide && <Route path="/styleguide" element={<Styleguide />} />}
      </Routes>
    </Suspense>
  )
}

export default App
