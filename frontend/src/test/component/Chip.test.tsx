import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import Chip from "@/components/ui/Chip"

describe("Chip", () => {
    it("is a link to its destination", () => {
        render(<MemoryRouter><Chip to="/?project=Work">Work</Chip></MemoryRouter>)

        expect(screen.getByRole("link", {name: "Work"})).toHaveAttribute("href", "/?project=Work")
    })

    it("is marked as current when selected", () => {
        render(<MemoryRouter><Chip to="/" selected>Work</Chip></MemoryRouter>)

        expect(screen.getByRole("link", {name: "Work"})).toHaveAttribute("aria-current", "true")
    })

    it("is not marked as current when not selected", () => {
        render(<MemoryRouter><Chip to="/">Work</Chip></MemoryRouter>)

        expect(screen.getByRole("link", {name: "Work"})).not.toHaveAttribute("aria-current")
    })
})