import { createRef } from "react"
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

    const button = screen.getByRole("button", { name: "Pick a date" })

    expect(button).toHaveAttribute("type", "button")
  })

  it("is type='submit'", () => {
    render(<IconButton label="Pick a date" type="submit" icon={<CalendarIcon />} />)

    const button = screen.getByRole("button", { name: "Pick a date" })

    expect(button).toHaveAttribute("type", "submit")
  })

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<IconButton label="Disabled" onClick={onClick} disabled icon={<CalendarIcon />} />)

    const iconButton = screen.getByRole("button", { name: "Disabled" })

    await user.click(iconButton)

    expect(onClick).not.toHaveBeenCalled()
  })

  it("is clicked on keyboard Enter", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<IconButton label="Tabbed" onClick={onClick} icon={<CalendarIcon />} />)
    const iconButton = screen.getByRole("button", { name: "Tabbed" })

    await user.tab()
    expect(iconButton).toHaveFocus()

    await user.keyboard("{Enter}")
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("is clicked on keyboard Space", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<IconButton label="Tabbed" onClick={onClick} icon={<CalendarIcon />} />)
    const iconButton = screen.getByRole("button", { name: "Tabbed" })

    await user.tab()
    expect(iconButton).toHaveFocus()

    await user.keyboard(" ")
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("forwards ref", () => {
    const ref = createRef<HTMLButtonElement>()

    render(<IconButton ref={ref} label="Use ref" icon={<CalendarIcon />} />)

    const iconButton = screen.getByRole("button", { name: "Use ref" })

    expect(ref.current).toBe(iconButton)
  })

  it("forwards id attribute", () => {
    render(<IconButton id="calendar" label="Use id" icon={<CalendarIcon />} />)

    const iconButton = screen.getByRole("button", { name: "Use id" })

    expect(iconButton).toHaveAttribute("id", "calendar")
  })

  it("forwards className", () => {
    render(<IconButton className="calendar" label="Use class" icon={<CalendarIcon />} />)

    const iconButton = screen.getByRole("button", { name: "Use class" })

    expect(iconButton).toHaveClass("calendar")
  })

  it("forwards data attribute", () => {
    render(<IconButton data-calendar="calendar" label="Use data" icon={<CalendarIcon />} />)

    const iconButton = screen.getByRole("button", { name: "Use data" })

    expect(iconButton).toHaveAttribute("data-calendar", "calendar")
  })
})
