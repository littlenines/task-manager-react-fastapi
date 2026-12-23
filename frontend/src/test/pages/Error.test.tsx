import { renderRoute } from "./routes"
import { describe, it, expect, beforeEach, vi, afterEach } from "vitest"
import { screen } from "@testing-library/react"

beforeEach(() => {
  document.title = ""
})

describe("404 page", () => {
  it("shows the heading for an unknown path", () => {
    renderRoute("/nope")
    expect(screen.getByRole("heading")).toHaveTextContent("Page not found")
  })

  it("shows the 404 page for a wrong-case path", () => {
    renderRoute("/Tasks")
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument()
  })

  it("sets the document title", () => {
    renderRoute("/nope")
    expect(document.title).toBe("Page not found · Taskboard")
  })

  it("moves focus to the heading", () => {
    renderRoute("/nope")
    expect(screen.getByRole("heading", { name: "Page not found" })).toHaveFocus()
  })

  it("links back to the tasks page", () => {
    renderRoute("/nope")
    const link = screen.getByRole("link", { name: "Go to tasks" })
    expect(link).toHaveAttribute("href", "/tasks")
  })
})

describe("Error Boundary", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it("shows the heading when a page throws", () => {
    renderRoute("/boom")
    expect(screen.getByRole("heading", { name: "Something went wrong" })).toBeInTheDocument()
  })

  it("sets the document title", () => {
    renderRoute("/boom")
    expect(document.title).toBe("Error · Taskboard")
  })

  it("shows the error message in development", () => {
    renderRoute("/boom")
    expect(screen.getByText(/boom/)).toBeInTheDocument()
  })

  it("hides the error message in production", () => {
    vi.stubEnv("DEV", false)
    renderRoute("/boom")

    expect(screen.getByRole("heading", { name: "Something went wrong" })).toBeInTheDocument()
    expect(screen.queryByText(/boom/)).not.toBeInTheDocument()
  })

  it("moves focus to the heading", () => {
    renderRoute("/boom")
    expect(screen.getByRole("heading", { name: "Something went wrong" })).toHaveFocus()
  })

  it("shows the reload button and a link back to the tasks page", () => {
    renderRoute("/boom")
    expect(screen.getByRole("button", { name: "Reload" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Go to tasks" })).toHaveAttribute("href", "/tasks")
  })
})

describe("Routing", () => {
  it("shows the page for a known path", () => {
    renderRoute("/")
    expect(document.title).toBe("Sign in · Taskboard")
  })

  it("treats a trailing slash like the plain path", () => {
    renderRoute("/register/")
    expect(document.title).toBe("Create account · Taskboard")
  })
})
