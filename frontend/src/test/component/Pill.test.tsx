import { describe, vi, it, expect } from "vitest"
import userEvent from "@testing-library/user-event"
import { screen, render } from "@testing-library/react"
import Pill from "@/components/ui/Pill"

describe("Pill", () => {
  it("shows its text", () => {
    render(<Pill>Learning</Pill>)
    expect(screen.getByText("Learning")).toBeInTheDocument()
  })

  it("is not interactive", async () => {
    const user = userEvent.setup()
    render(<Pill>Learning</Pill>)

    expect(screen.queryByRole("button")).not.toBeInTheDocument()
    expect(screen.queryByRole("link")).not.toBeInTheDocument()

    await user.tab()

    expect(document.body).toHaveFocus()
  })
})
