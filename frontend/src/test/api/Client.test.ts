import { describe, expect, it } from "vitest"
import axios from "axios"
import { http, HttpResponse } from "msw"
import { server } from "@/mocks/server"
import { ApiError } from "@/api/axiosError"
import { deleteTask, getTasks } from "@/api/tasks"

describe("api client", () => {
  it("returns tasks", async () => {
    await expect(getTasks()).resolves.toHaveLength(2)
  })

  it("turns a stopped backend into a network error", async () => {
    server.use(http.get("*/tasks", () => HttpResponse.error()))

    await expect(getTasks()).rejects.toMatchObject({
      kind: "network",
      message: "Can't reach the server. Check your connection.",
    })
  })

  it("uses the server's message for an HTTP error", async () => {
    server.use(http.get("*/tasks", () => HttpResponse.json({ detail: "Task not found" }, { status: 404 })))

    await expect(getTasks()).rejects.toMatchObject({
      kind: "not-found",
      message: "Task not found",
    })
  })

  it("doe snot crash on a non JSON 502", async () => {
    server.use(
      http.get(
        "*/tasks",
        () =>
          new HttpResponse("<html><body>Bad Gateway</body></html>", {
            status: 502,
            headers: { "Content-Type": "text/html" },
          }),
      ),
    )

    const error = await getTasks().catch((error) => error)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ kind: "server", status: 502, message: "Something went wrong." })
  })

  it("handles a 204 with no body", async () => {
    await expect(deleteTask(1)).resolves.toBeUndefined()
  })

  it("lets an aborted request through as a cancel", async () => {
    const controller = new AbortController()

    controller.abort()

    const error = await getTasks(controller.signal).catch((error) => error)

    expect(axios.isCancel(error)).toBe(true)
  })
})
