import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import IconButton from "@/components/ui/IconButton"
import { CalendarIcon } from "@/components/icons"

describe("Icon Button", () => {
  it("calls onClick", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<IconButton label="Icon button" onClick={onClick} icon={<CalendarIcon />} />)

    const iconButton = screen.getByRole("button", { name: "Icon button" })

    await user.click(iconButton)

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("hides the icon from screen readers", () => {
    render(<IconButton label="Pick a date" icon={<CalendarIcon data-testid="icon" />} />)

    const button = screen.getByRole("button", { name: "Pick a date" })
    const icon = screen.getByTestId("icon")

    expect(button).toContainElement(icon)
    expect(icon).toHaveAttribute("aria-hidden", "true")
  })

  it("is type='button' by default", () => {
    render(<IconButton label="Pick a date" icon={<CalendarIcon />} />)

    const button = screen.getByRole("button", {name: "Pick a date"})

    expect(button).toHaveAttribute("type", "button")
  })

  it("is type='submit'", () => {
    render(<IconButton label="Pick a date" type="submit" icon={<CalendarIcon />} />)

    const button = screen.getByRole("button", {name: "Pick a date"})

    expect(button).toHaveAttribute("type", "submit")
  })

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<IconButton label="Disabled" onClick={onClick} disabled icon={<CalendarIcon />} />)

    const iconButton = screen.getByRole("button", {name: "Disabled"})

    await user.click(iconButton)

    expect(onClick).not.toHaveBeenCalled()
  })
})
