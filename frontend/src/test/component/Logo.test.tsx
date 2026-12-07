import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import Logo from "@/components/ui/Logo"

describe("Logo", () => {
    it("is rendered", () => {
        render(<Logo label="logo" />)
        expect(screen.getByRole("img", {name: "logo"})).toBeInTheDocument()
    })

    it("is hidden from screen readers without a label", () => {
        render(<Logo />)

        expect(screen.queryByRole("img")).not.toBeInTheDocument()
    })
})