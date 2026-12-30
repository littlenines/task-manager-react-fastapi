import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { act, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { http, HttpResponse } from "msw"
import { server } from "@/mocks/server"
import { sampleTasks } from "@/mocks/handlers"
import { getAddBar, renderPage } from "./helpers"

describe("Tasks page", () => {
  it("shows the tasks from the API", async () => {
    renderPage()

    expect(await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })).toBeInTheDocument()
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

    const checkbox = await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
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

    const checkbox = await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })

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

    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })
    await user.clear(input)
    await user.type(input, "Hello world{Enter}")

    await expect.poll(() => body).toEqual({ title: "Hello world" })
    expect(await screen.findByRole("checkbox", { name: "Mark as done: Hello world" })).toBeInTheDocument()
  })

  it("keeps the old title on Escape", async () => {
    const user = userEvent.setup()
    renderPage()

    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })

    await user.clear(input)
    await user.type(input, "New title{Escape}")

    expect(screen.getByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })).toBeInTheDocument()
  })

  it("puts the old title back when saving fails", async () => {
    const user = userEvent.setup()
    server.use(http.patch("*/tasks/:id", () => HttpResponse.json({ detail: "Boom" }, { status: 500 })))
    renderPage()

    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })
    await user.clear(input)
    await user.type(input, "Hello there{Enter}")

    expect(await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })).toBeInTheDocument()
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

    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })
    await user.clear(input)
    await user.type(input, "{Enter}")

    expect(screen.getByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })).toBeInTheDocument()
    expect(body).toBeUndefined()
  })

  it("focuses on edit button after Escape", async () => {
    const user = userEvent.setup()
    renderPage()

    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const input = screen.getByRole("textbox", { name: "Task title" })

    await user.clear(input)
    await user.type(input, "{Escape}")

    expect(screen.getAllByRole("button", { name: "Edit task" })[0]).toHaveFocus()
  })
})

describe("Deleting a task", () => {
  const name = "Mark as done: Model a Task with Pydantic"

  const deleteFirstTask = async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderPage()

    await screen.findByRole("checkbox", { name })
    await user.click(screen.getAllByRole("button", { name: "Delete task" })[0])
    return user
  }

  const waitForToastToExpire = () => act(() => vi.advanceTimersByTimeAsync(5000))

  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("sends the delete only when the toast expires", async () => {
    let deletedId: unknown
    server.use(
      http.delete("*/tasks/:id", ({ params }) => {
        deletedId = params.id
        return new HttpResponse(null, { status: 204 })
      }),
    )

    await deleteFirstTask()

    expect(screen.queryByRole("checkbox", { name })).not.toBeInTheDocument()
    expect(screen.getByText("Task deleted")).toBeInTheDocument()
    expect(deletedId).toBeUndefined()

    await waitForToastToExpire()

    await waitFor(() => expect(deletedId).toBe("1"))
    expect(screen.queryByText("Task deleted")).not.toBeInTheDocument()
    expect(screen.queryByRole("checkbox", { name })).not.toBeInTheDocument()
  })

  it("puts the task back in the same place on Undo and sends nothing", async () => {
    let isSent = false
    server.use(
      http.delete("*/tasks/:id", () => {
        isSent = true
        return new HttpResponse(null, { status: 204 })
      }),
    )

    const user = await deleteFirstTask()
    await user.click(screen.getByRole("button", { name: "Undo" }))

    expect(screen.getAllByRole("checkbox")[0]).toHaveAccessibleName(name)
    expect(screen.queryByText("Task deleted")).not.toBeInTheDocument()

    await waitForToastToExpire()
    expect(isSent).toBe(false)
  })

  it("puts the task back and shows an error when deleting fails", async () => {
    server.use(http.delete("*/tasks/:id", () => HttpResponse.json({ detail: "This fails" }, { status: 500 })))

    await deleteFirstTask()
    expect(screen.queryByRole("checkbox", { name })).not.toBeInTheDocument()

    await waitForToastToExpire()

    expect(await screen.findByRole("checkbox", { name })).toBeInTheDocument()
    expect(screen.getByText("Couldn't delete the task.")).toBeInTheDocument()
  })
})

describe("Choosing a project", () => {
  it("adds a task to the chosen project", async () => {
    const user = userEvent.setup()
    let body: unknown

    server.use(
      http.post("*/tasks", async ({ request }) => {
        body = await request.json()
        return HttpResponse.json({ ...sampleTasks[0], id: 3, title: "Send report", project: "Work" })
      }),
    )

    renderPage()
    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })

    const addBar = getAddBar()
    await user.click(addBar.getByRole("combobox", { name: "Project" }))
    await user.click(addBar.getByRole("option", { name: /Work/ }))
    await user.type(addBar.getByRole("textbox", { name: "New task title" }), "Send report{Enter}")

    expect(await screen.findByRole("checkbox", { name: "Mark as done: Send report" })).toBeInTheDocument()
    expect(body).toEqual({ title: "Send report", project: "Work" })
  })

  it("adds a task to a new project and shows it in the sidebar", async () => {
    const user = userEvent.setup()
    renderPage()
    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })

    const addBar = getAddBar()
    await user.click(addBar.getByRole("combobox", { name: "Project" }))
    await user.click(addBar.getByRole("option", { name: /New project/ }))
    await user.type(addBar.getByRole("textbox", { name: "Project name" }), "Garden")
    await user.type(addBar.getByRole("textbox", { name: "New task title" }), "Plant{Enter}")

    expect(await screen.findByRole("link", { name: "Garden, 1 task" })).toBeInTheDocument()
    expect(addBar.getByRole("combobox", { name: "Project" })).toHaveTextContent("Garden")
  })

  it("reuses a project when only the case differs", async () => {
    const user = userEvent.setup()
    renderPage()
    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })

    const addBar = getAddBar()
    await user.click(addBar.getByRole("combobox", { name: "Project" }))
    await user.click(addBar.getByRole("option", { name: /New project/ }))
    await user.type(addBar.getByRole("textbox", { name: "Project name" }), "work")
    await user.type(addBar.getByRole("textbox", { name: "New task title" }), "Send report{Enter}")

    expect(await screen.findByRole("link", { name: "Work, 1 task" })).toBeInTheDocument()
    expect(screen.queryByRole("link", { name: /^work/ })).not.toBeInTheDocument()
  })

  it("disables Add task while the new project has no name", async () => {
    const user = userEvent.setup()
    renderPage()

    const addBar = getAddBar()
    await user.type(addBar.getByRole("textbox", { name: "New task title" }), "Plant")
    await user.click(addBar.getByRole("combobox", { name: "Project" }))
    await user.click(addBar.getByRole("option", { name: /New project/ }))

    expect(addBar.getByRole("button", { name: "Add task" })).toBeDisabled()

    await user.type(addBar.getByRole("textbox", { name: "Project name" }), "Garden")

    expect(addBar.getByRole("button", { name: "Add task" })).toBeEnabled()
  })

  it("goes back to the list with the x button", async () => {
    const user = userEvent.setup()
    renderPage()

    const addBar = getAddBar()
    await user.click(addBar.getByRole("combobox", { name: "Project" }))
    await user.click(addBar.getByRole("option", { name: /New project/ }))
    await user.click(addBar.getByRole("button", { name: "Back to project list" }))

    expect(addBar.getByRole("combobox", { name: "Project" })).toHaveTextContent("Learning")
  })

  it("shows the counter from 40 characters and stops at 50", async () => {
    const user = userEvent.setup()
    renderPage()

    const addBar = getAddBar()
    await user.click(addBar.getByRole("combobox", { name: "Project" }))
    await user.click(addBar.getByRole("option", { name: /New project/ }))

    const input = addBar.getByRole("textbox", { name: "Project name" })
    await user.type(input, "a".repeat(39))
    expect(addBar.queryByText("39/50")).not.toBeInTheDocument()

    await user.type(input, "a")
    expect(addBar.getByText("40/50")).toBeInTheDocument()

    await user.type(input, "a".repeat(11))
    expect(addBar.getByText("50/50")).toBeInTheDocument()
  })

  it("starts with the project from the filter and follows it", async () => {
    const user = userEvent.setup()
    renderPage("/tasks?project=Work")

    const select = getAddBar().getByRole("combobox", { name: "Project" })
    expect(select).toHaveTextContent("Work")

    await user.click(await screen.findByRole("link", { name: "Learning, 2 tasks" }))
    expect(select).toHaveTextContent("Learning")
  })

  it("moves a task to another project", async () => {
    const user = userEvent.setup()
    let body: unknown

    server.use(
      http.patch("*/tasks/:id", async ({ request }) => {
        body = await request.json()
        return HttpResponse.json({ ...sampleTasks[0], project: "Work" })
      }),
    )

    renderPage()
    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getAllByRole("button", { name: "Edit task" })[0])

    const editForm = within(screen.getByRole("textbox", { name: "Task title" }).closest("form")!)
    await user.click(editForm.getByRole("combobox", { name: "Project" }))
    await user.click(editForm.getByRole("option", { name: /Work/ }))
    await user.click(screen.getByRole("button", { name: "Save task" }))

    await expect.poll(() => body).toEqual({ project: "Work" })
    expect(screen.getByRole("link", { name: "Work, 1 task" })).toBeInTheDocument()
  })

  it("switches to All when the last task of the project is deleted", async () => {
    const user = userEvent.setup()
    server.use(http.get("*/tasks", () => HttpResponse.json([{ ...sampleTasks[0], project: "Garden" }, sampleTasks[1]])))

    renderPage("/tasks?project=Garden")
    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getByRole("button", { name: "Delete task" }))

    expect(await screen.findByRole("checkbox", { name: "Mark as not done: Read the FastAPI tutorial" })).toBeInTheDocument()
    expect(screen.queryByRole("link", { name: /Garden/ })).not.toBeInTheDocument()
  })

  it("stays on a default project when its last task is deleted", async () => {
    const user = userEvent.setup()
    server.use(http.get("*/tasks", () => HttpResponse.json([{ ...sampleTasks[0], project: "Work" }, sampleTasks[1]])))

    renderPage("/tasks?project=Work")
    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })
    await user.click(screen.getByRole("button", { name: "Delete task" }))

    expect(screen.getByText("Nothing here yet. Add a task.")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Work, 0 tasks" })).toHaveAttribute("aria-current", "true")
  })

  it("loads the tasks after Retry", async () => {
    server.use(http.get("*/tasks", () => HttpResponse.error(), { once: true }))

    renderPage()
    await userEvent.click(await screen.findByRole("button", { name: "Retry" }))

    expect(await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })).toBeInTheDocument()
    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  })
})
