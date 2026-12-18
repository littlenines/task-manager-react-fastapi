import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import DateField from "@/components/ui/DateField"

describe("DateField", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 11, 10) })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("opens the calendar on click, not on focus", async () => {
    const user = userEvent.setup()
    render(<DateField value={null} onChange={() => {}} />)

    await user.tab()
    expect(screen.getByRole("button", { name: "Add a due date" })).toHaveFocus()
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Add a due date" }))
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  it("calls onChange with the picked day and closes", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<DateField value="2026-12-20" onChange={onChange} />)

    await user.click(screen.getByRole("button", { name: "Due date: 20 Dec 2026" }))
    await user.click(screen.getByRole("gridcell", { name: /December 24th, 2026/ }))

    expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-24")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("picks a day with the keyboard", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<DateField value="2026-12-20" onChange={onChange} />)

    await user.tab()
    await user.keyboard("{Enter}{ArrowDown}{ArrowRight}{Enter}")

    expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-21")
  })

  it("does not allow picking a day in the past", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<DateField value={null} onChange={onChange} />)

    await user.click(screen.getByRole("button", { name: "Add a due date" }))
    expect(screen.queryByRole("button", { name: "Previous Month" })).not.toBeInTheDocument()

    await user.click(screen.getByRole("gridcell", { name: /December 9th, 2026/ }))
    expect(onChange).not.toHaveBeenCalled()

    await user.click(screen.getByRole("gridcell", { name: /December 10th, 2026/ }))
    expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-10")
  })

  it("moves an overdue date forward with the keyboard", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<DateField value="2026-12-02" onChange={onChange} />)

    await user.click(screen.getByRole("button", { name: "Due date: 2 Dec 2026" }))
    await user.keyboard("{ArrowDown}{ArrowRight}{Enter}")

    expect(onChange).toHaveBeenCalledExactlyOnceWith("2026-12-10")
  })

  it("closes on Escape without picking", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<DateField value={null} onChange={onChange} />)

    await user.click(screen.getByRole("button", { name: "Add a due date" }))
    await user.keyboard("{Escape}")

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(onChange).not.toHaveBeenCalled()
  })

  it("clears the date and keeps focus on the field", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<DateField value="2026-12-20" onChange={onChange} />)

    await user.click(screen.getByRole("button", { name: "Clear date" }))

    expect(onChange).toHaveBeenCalledExactlyOnceWith(null)
    expect(screen.getByRole("button", { name: /Due date/ })).toHaveFocus()
  })
})
