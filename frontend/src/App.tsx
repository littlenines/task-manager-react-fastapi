import { Outlet } from "react-router"
import { ToastProvider } from "@/context/ToastContext"

function App() {
  return (
    <ToastProvider>
      <Outlet />
    </ToastProvider>
  )
}

export default App
