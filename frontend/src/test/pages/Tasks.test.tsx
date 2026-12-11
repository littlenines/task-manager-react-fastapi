import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router"
import { http, HttpResponse } from "msw"
import { server } from "@/mocks/server"
import Tasks from "@/pages/Tasks"

const renderPage = () =>
  render(
    <MemoryRouter>
      <Tasks />
    </MemoryRouter>,
  )

describe("Tasks page", () => {
  it("shows the tasks from the API", async () => {
    renderPage()

    expect(await screen.findByRole("checkbox", { name: "Model a Task with Pydantic" })).toBeInTheDocument()
  })

  it("shows the empty state", async () => {
    server.use(http.get("*/tasks", () => HttpResponse.json([])))

    renderPage()

    expect(await screen.findByText("Nothing here yet. Add a task.")).toBeInTheDocument()
  })

  it("shows the error when the backend is stopped", async () => {
    server.use(http.get("*/tasks", () => HttpResponse.error()))

    renderPage()

    expect(await screen.findByRole("alert")).toHaveTextContent("Can't reach the server")
  })

  it("puts a toggled task back when saving fails", async () => {
    const user = userEvent.setup()
    server.use(http.patch("*/tasks/:id", () => HttpResponse.json({ detail: "Boom" }, { status: 500 })))

    renderPage()

    const checkbox = await screen.findByRole("checkbox", { name: "Model a Task with Pydantic" })
    await user.click(checkbox)

    await expect.poll(() => checkbox).not.toBeChecked()
  })

  it("aborts the request when the page unmounts", async () => {
    let signal: AbortSignal | undefined

    server.use(
      http.get("*/tasks", ({ request }) => {
        signal = request.signal
        return new Promise(() => {})
      }),
    )

    const { unmount } = renderPage()
    await expect.poll(() => signal).toBeDefined()
    unmount()

    await expect.poll(() => signal?.aborted).toBe(true)
  })
})
