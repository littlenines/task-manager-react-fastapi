import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router"
import Tasks from "./pages/Tasks"

const Styleguide = import.meta.env.DEV ? lazy(() => import("@/pages/Styleguide")) : null

function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<h1>Hello World</h1>} />
        <Route path="/tasks" element={<Tasks/>} />
        {Styleguide && <Route path="/styleguide" element={<Styleguide />} />}
      </Routes>
    </Suspense>
  )
}

export default App
