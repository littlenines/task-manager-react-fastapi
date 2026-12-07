import { describe, it, vi, expect } from "vitest"
import userEvent from "@testing-library/user-event"
import { render, screen } from "@testing-library/react"
import Checkbox from "@/components/ui/Checkbox"

describe("Checkbox", () => {
  it("is found with getByRole('checkbox', { name })", () => {
    render(<Checkbox label="Title" />)
    expect(screen.getByRole("checkbox", { name: "Title" })).toBeInTheDocument()
  })

  it("is checked on click", async () => {
    const user = userEvent.setup()

    render(<Checkbox label="Title" />)

    const checkbox = screen.getByRole("checkbox", { name: "Title" })

    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)

    expect(checkbox).toBeChecked()
  })

  it("toggles when the label text is clicked", async () => {
    const user = userEvent.setup()

    render(<Checkbox label="Title" />)

    const label = screen.getByText("Title")

    await user.click(label)

    expect(screen.getByRole("checkbox", { name: "Title" })).toBeChecked()
  })

  it("reports clicks through onChange when controlled", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<Checkbox label="Buy milk" checked={false} onChange={onChange} />)

    const checkbox = screen.getByRole("checkbox", { name: "Buy milk" })

    await user.click(checkbox)

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(checkbox).not.toBeChecked()
  })

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Buy milk" disabled />)

    const checkbox = screen.getByRole("checkbox", { name: "Buy milk" })

    await user.click(checkbox)

    expect(checkbox).not.toBeChecked()
  })

  it("toggles with the Space key", async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Buy milk" />)

    const checkbox = screen.getByRole("checkbox", { name: "Buy milk" })

    expect(checkbox).not.toBeChecked()

    await user.tab()

    expect(checkbox).toHaveFocus()

    await user.keyboard(" ")

    expect(checkbox).toBeChecked()
  })

  it("keeps its accessible name when the label is hidden", () => {
    render(<Checkbox label="Mark done" hideLabel />)

    expect(screen.getByRole("checkbox", { name: "Mark done" })).toBeInTheDocument()
  })
})
