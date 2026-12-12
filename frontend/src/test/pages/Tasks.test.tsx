import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router"
import { http, HttpResponse } from "msw"
import { server } from "@/mocks/server"
import { sampleTasks } from "@/mocks/handlers"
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

  it("ticks the task when clicked on checkbox", async () => {
    const user = userEvent.setup()
    let body: unknown

    server.use(
      http.patch("*/tasks/:id", async ({ request }) => {
        body = await request.json()
        return HttpResponse.json({ ...sampleTasks[0], done: true })
      }),
    )

    renderPage()

    const checkbox = await screen.findByRole("checkbox", { name: "Model a Task with Pydantic" })

    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)

    await expect.poll(() => body).toEqual({ done: true })
    expect(checkbox).toBeChecked()
  })

  it("saves the new title", async () => {
    const user = userEvent.setup()
    let body: unknown

    server.use(
      http.patch("*/tasks/:id", async ({ request }) => {
        body = await request.json()
        return HttpResponse.json({ ...sampleTasks[0], title: "Hello world" })
      }),
    )

    renderPage()

    await screen.findByRole("checkbox", { name: "Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })
    await user.clear(input)
    await user.type(input, "Hello world{Enter}")

    await expect.poll(() => body).toEqual({ title: "Hello world" })
    expect(await screen.findByRole("checkbox", { name: "Hello world" })).toBeInTheDocument()
  })

  it("keeps the old title on Escape", async () => {
    const user = userEvent.setup()
    renderPage()

    await screen.findByRole("checkbox", { name: "Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })

    await user.clear(input)
    await user.type(input, "New title{Escape}")

    expect(screen.getByRole("checkbox", { name: "Model a Task with Pydantic" })).toBeInTheDocument()
  })

  it("puts the old title back when saving fails", async () => {
    const user = userEvent.setup()
    server.use(http.patch("*/tasks/:id", () => HttpResponse.json({ detail: "Boom" }, { status: 500 })))
    renderPage()

    await screen.findByRole("checkbox", { name: "Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })
    await user.clear(input)
    await user.type(input, "Hello there{Enter}")

    expect(await screen.findByRole("checkbox", { name: "Model a Task with Pydantic" })).toBeInTheDocument()
  })

  it("sends no request on empty title", async () => {
    const user = userEvent.setup()
    let body: unknown

    server.use(
      http.patch("*/tasks/:id", async ({ request }) => {
        body = await request.json()
        return HttpResponse.json({ ...sampleTasks[0], title: "Hello world" })
      }),
    )

    renderPage()

    await screen.findByRole("checkbox", {name: "Model a Task with Pydantic"})
    await user.click(screen.getAllByRole("button", {name: "Edit task"})[0])

    const input = screen.getByRole("textbox", {name: "Task title"})
    await user.clear(input)
    await user.type(input, "{Enter}")

    expect(screen.getByRole("checkbox", {name: "Model a Task with Pydantic"})).toBeInTheDocument()
    expect(body).toBeUndefined()
  })

  it("focuses on edit button after Escape", async () => {
    const user = userEvent.setup()
    renderPage()

    await screen.findByRole("checkbox", {name: "Model a Task with Pydantic"})
    await user.click(screen.getAllByRole("button", {name: "Edit task"})[0])

    const input = screen.getByRole("textbox", {name: "Task title"})

    await user.clear(input)
    await user.type(input, "{Escape}")

    expect(screen.getAllByRole("button", {name: "Edit task"})[0]).toHaveFocus()
  })

  it("removes the task when deleted", async () => {
    const user = userEvent.setup()
    renderPage()

    await screen.findByRole("checkbox", {name: "Model a Task with Pydantic"})
    await user.click(screen.getAllByRole("button", {name: "Delete task"})[0])

    expect(screen.queryByRole("checkbox", {name: "Model a Task with Pydantic"})).not.toBeInTheDocument()
  })

  it("puts the task back when deleting fails", async () => {
    const user = userEvent.setup()
    server.use(http.delete("*/tasks/:id", () => HttpResponse.json({detail: "This fails"}, {status: 500})))

    renderPage()

    await screen.findByRole("checkbox", {name: "Model a Task with Pydantic"})
    await user.click(screen.getAllByRole("button", {name: "Delete task"})[0])

    expect(await screen.findByRole("checkbox", {name: "Model a Task with Pydantic"})).toBeInTheDocument()
  })
})
