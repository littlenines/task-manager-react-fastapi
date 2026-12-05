import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import Button from "@/components/ui/Button"

describe("Button", () => {
  it("shows text inside to be Save", () => {
    render(<Button>Save</Button>)

    expect(screen.getByRole("button", { name: "Save" })).toHaveTextContent("Save")
  })

  it("is type='button' by default, so it doesn't submit forms", () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("type", "button")
  })

  it("can be a submit button", () => {
    render(<Button type="submit">Save</Button>)
    expect(screen.getByRole("button", {name: "Save"})).toHaveAttribute("type", "submit")
  })

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button onClick={onClick}>Save</Button>)

    await user.click(screen.getByRole("button", { name: "Save" }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button disabled onClick={onClick}>Save</Button>)

    await user.click(screen.getByRole("button", { name: "Save" }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it("is disabled and busy while loading", () => {
    render(<Button isLoading>Save</Button>)
    const button = screen.getByRole("button", { name: "Save" })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute("aria-busy", "true")
  })

  it("is busy while loading and ignores clicks", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button onClick={onClick} isLoading>Save</Button>)

    const button = screen.getByRole("button", { name: "Save" })

    await user.click(button)

    expect(button).toHaveAttribute("aria-busy", "true")
    expect(onClick).not.toHaveBeenCalled()
  })

  it("ignores a second click once loading starts", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    const { rerender } = render(<Button onClick={onClick}>Save</Button>)
    const button = screen.getByRole("button", { name: "Save" })

    await user.click(button)

    rerender(<Button isLoading onClick={onClick}>Save</Button>)

    await user.click(button)

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
