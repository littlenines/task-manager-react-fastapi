import { render, screen, within } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { ToastProvider } from "@/context/ToastContext"
import Tasks from "@/pages/Tasks"

export const renderPage = (url = "/tasks") =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <ToastProvider>
        <Tasks />
      </ToastProvider>
    </MemoryRouter>,
  )

export const getAddBar = () => within(screen.getAllByRole("button", { name: "Add task" })[0].closest("form")!)
