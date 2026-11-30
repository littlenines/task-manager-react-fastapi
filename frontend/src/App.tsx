import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router"

const Styleguide = import.meta.env.DEV ? lazy(() => import("@/pages/Styleguide")) : null

function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<h1>Hello World</h1>} />
        {Styleguide && <Route path="/styleguide" element={<Styleguide />} />}
      </Routes>
    </Suspense>
  )
}

export default App
