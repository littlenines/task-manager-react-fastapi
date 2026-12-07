import { useLocation } from "react-router"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import Chip from "@/components/ui/Chip"

const LocationDisplay = () => {
  const location = useLocation()
  return <p data-testid="location">{location.pathname + location.search}</p>
}

describe("Chip", () => {
  it("is a link to its destination", () => {
    render(
      <MemoryRouter>
        <Chip to="/?project=Work">Work</Chip>
      </MemoryRouter>,
    )

    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("href", "/?project=Work")
  })

  it("is marked as current when selected", () => {
    render(
      <MemoryRouter>
        <Chip to="/" selected>
          Work
        </Chip>
      </MemoryRouter>,
    )

    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "true")
  })

  it("is not marked as current when not selected", () => {
    render(
      <MemoryRouter>
        <Chip to="/">Work</Chip>
      </MemoryRouter>,
    )

    expect(screen.getByRole("link", { name: "Work" })).not.toHaveAttribute("aria-current")
  })

  it("is navigated using keyboard Enter", async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Chip to="/?project=Work">Work</Chip>
        <LocationDisplay />
      </MemoryRouter>,
    )

    const chip = screen.getByRole("link", { name: "Work" })

    await user.tab()
    expect(chip).toHaveFocus()

    await user.keyboard("{Enter}")
    expect(screen.getByTestId("location")).toHaveTextContent("/?project=Work")
  })
})
