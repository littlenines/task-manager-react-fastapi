import { useLocation } from "react-router"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import userEvent from "@testing-library/user-event"
import SegmentedControl from "@/components/ui/SegmentedControl"

const segments = [
  { text: "All", to: "/" },
  { text: "Open", to: "/?status=open", active: true },
  { text: "Done", to: "/?status=done" },
]

const LocationDisplay = () => {
  const location = useLocation()
  return <p data-testid="location">{location.pathname + location.search}</p>
}

const renderControl = () =>
  render(
    <MemoryRouter>
      <SegmentedControl label="Filter by status" segments={segments} />
      <LocationDisplay />
    </MemoryRouter>,
  )

describe("Segmented Control", () => {
  it("is a navigation landmark named by its label", () => {
    renderControl()
    expect(screen.getByRole("navigation", { name: "Filter by status" })).toBeInTheDocument()
  })

  it("renders a link for each segment", () => {
    renderControl()
    expect(screen.getAllByRole("link")).toHaveLength(3)
    expect(screen.getByRole("link", { name: "Done" })).toHaveAttribute("href", "/?status=done")
  })

  it("marks only the active segment as current", () => {
    renderControl()

    expect(screen.getByRole("link", { name: "Open" })).toHaveAttribute("aria-current", "true")
    expect(screen.getByRole("link", { name: "All" })).not.toHaveAttribute("aria-current")
    expect(screen.getByRole("link", { name: "Done" })).not.toHaveAttribute("aria-current")
  })

  it("is navigated using keyboard Enter", async () => {
    const user = userEvent.setup()

    renderControl()

    await user.tab()
    expect(screen.getByRole("link", { name: "All" })).toHaveFocus()

    await user.tab()
    expect(screen.getByRole("link", { name: "Open" })).toHaveFocus()

    await user.tab()
    expect(screen.getByRole("link", { name: "Done" })).toHaveFocus()

    await user.keyboard("{Enter}")
    expect(screen.getByTestId("location")).toHaveTextContent("/?status=done")
  })
})
