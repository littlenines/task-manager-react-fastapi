import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import SegmentedControl from "@/components/ui/SegmentedControl"

const segments = [
  { text: "All", to: "/" },
  { text: "Open", to: "/?status=open", active: true },
  { text: "Done", to: "/?status=done" },
]

const renderControl = () =>
  render(
    <MemoryRouter>
      <SegmentedControl label="Filter by status" segments={segments} />
    </MemoryRouter>,
  )

describe("Segmented Control", () => {
    it("is a navigation landmark named by its label", () => {
        renderControl()
        expect(screen.getByRole("navigation", {name: "Filter by status"})).toBeInTheDocument()
    })

    it("renders a link for each segment", () => {
        renderControl()
        expect(screen.getAllByRole("link")).toHaveLength(3)
        expect(screen.getByRole("link", {name: "Done"})).toHaveAttribute("href", "/?status=done")
    })

    it("marks only the active segment as current", () => {
        renderControl()

        expect(screen.getByRole("link", {name: "Open"})).toHaveAttribute("aria-current", "true")
        expect(screen.getByRole("link", {name: "All"})).not.toHaveAttribute("aria-current")
        expect(screen.getByRole("link", {name: "Done"})).not.toHaveAttribute("aria-current")
    })

})
