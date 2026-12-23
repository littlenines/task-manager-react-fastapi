import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { http, HttpResponse } from "msw"
import { server } from "@/mocks/server"
import { sampleTasks } from "@/mocks/handlers"
import { getAddBar, renderPage } from "./helpers"

describe("Choosing a due date", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 11, 10) })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("adds a task with a due date and resets the field", async () => {
    const user = userEvent.setup()
    let body: { due?: string } = {}

    server.use(
      http.post("*/tasks", async ({ request }) => {
        body = (await request.json()) as { due?: string }
        return HttpResponse.json({ ...sampleTasks[0], id: 3, title: "Send report", due: body.due })
      }),
    )

    renderPage()
    await screen.findByRole("checkbox", { name: "Mark as done: Model a Task with Pydantic" })

    const addBar = getAddBar()
    await user.click(addBar.getByRole("button", { name: "Add a due date" }))
    await user.click(addBar.getAllByRole("gridcell", { name: /15th/ })[0])
    await user.type(addBar.getByRole("textbox", { name: "New task title" }), "Send report{Enter}")

    expect(await screen.findByRole("checkbox", { name: "Mark as done: Send report" })).toBeInTheDocument()
    expect(body.due).toBe("2026-12-15")
    expect(addBar.getByRole("button", { name: "Add a due date" })).toBeInTheDocument()
  })

  it("changes and clears the due date of a task", async () => {
    const user = userEvent.setup()
    const bodies: unknown[] = []

    server.use(
      http.get("*/tasks", () => HttpResponse.json([{ ...sampleTasks[0], due: "2026-12-20" }])),
      http.patch("*/tasks/:id", async ({ request }) => {
        const changes = (await request.json()) as object
        bodies.push(changes)
        return HttpResponse.json({ ...sampleTasks[0], ...changes })
      }),
    )

    renderPage()
    await user.click(await screen.findByRole("button", { name: "Edit task" }))
    await user.click(screen.getByRole("button", { name: "Due date: 20 Dec 2026" }))
    await user.click(screen.getByRole("gridcell", { name: /December 24th, 2026/ }))
    await user.click(screen.getByRole("button", { name: "Save task" }))
    await expect.poll(() => bodies).toEqual([{ due: "2026-12-24" }])

    await user.click(screen.getByRole("button", { name: "Edit task" }))
    await user.click(screen.getByRole("button", { name: "Clear date" }))
    await user.click(screen.getByRole("button", { name: "Save task" }))
    await expect.poll(() => bodies).toEqual([{ due: "2026-12-24" }, { due: null }])
  })
})

describe("Showing a due date", () => {
  const showTask = (changes: object) => {
    const task = { ...sampleTasks[0], title: "Send report", ...changes }

    server.use(
      http.get("*/tasks", () => HttpResponse.json([task])),
      http.patch("*/tasks/:id", async ({ request }) => HttpResponse.json({ ...task, ...((await request.json()) as object) })),
    )
  }

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 11, 10) })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("warns about an overdue task until it is done", async () => {
    const user = userEvent.setup()
    showTask({ due: "2026-12-02" })
    renderPage()

    expect(await screen.findByText("Overdue · 2 Dec")).toBeInTheDocument()

    await user.click(screen.getByRole("checkbox", { name: "Mark as done: Send report" }))

    expect(screen.getByText("2 Dec")).toBeInTheDocument()
    expect(screen.queryByText(/Overdue/)).not.toBeInTheDocument()
  })

  it("becomes overdue when the page stays open past midnight", async () => {
    const user = userEvent.setup()
    showTask({ due: "2026-12-10" })
    renderPage()

    expect(await screen.findByText("Today")).toBeInTheDocument()

    vi.setSystemTime(new Date(2026, 11, 11))
    await user.type(getAddBar().getByRole("textbox", { name: "New task title" }), "a")

    expect(screen.getByText("Overdue · 10 Dec")).toBeInTheDocument()
  })

  it.each([null, "not a date"])("shows nothing for %s", async (due) => {
    const user = userEvent.setup()
    showTask({ due })
    renderPage()

    await screen.findByRole("checkbox", { name: "Mark as done: Send report" })
    expect(screen.queryByRole("time")).not.toBeInTheDocument()
    expect(screen.queryByText(/Invalid|Overdue/)).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Edit task" }))
    expect(screen.getAllByRole("button", { name: "Add a due date" }).length).toBe(3)
  })
})
