import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import TextField from "@/components/ui/TextField"

describe("TextField", () => {
    it("links the label to the input", () => {
        render(<TextField label="Email" />)
        expect(screen.getByLabelText("Email")).toBeInTheDocument()
    })

    it("labels the input without showing the label when hideLabel is set", () => {
        render(<TextField label="Email" hideLabel />)

        expect(screen.getByLabelText("Email")).toBeInTheDocument()
        expect(screen.queryByText("Email")).not.toBeInTheDocument()
    })

    it("lets the user type", async () => {
        const user = userEvent.setup()
        render(<TextField label="Title"/>)

        const textField = screen.getByRole("textbox", {name: "Title"})

        await user.type(textField, "Buy milk")

        expect(textField).toHaveValue("Buy milk")
    })

    it("calls onChange for each character", async () => {
        const user = userEvent.setup()
        const onChange = vi.fn()

        render(<TextField label="Title" onChange={onChange}/>)

        const inputField = screen.getByRole("textbox", {name: "Title"})

        await user.type(inputField, "abc")

        expect(onChange).toHaveBeenCalledTimes(3)
    })

    it("sets aria-invalid on error and links the message with aria-describedby", () => {
        render(<TextField label="Title" error="Title is required"/>)

        const input = screen.getByRole("textbox", {name: "Title"})

        expect(input).toHaveAttribute("aria-invalid", "true")
        expect(input).toHaveAccessibleDescription("Title is required")
    })

    it("sets the error message and role='alert'", () => {
        render(<TextField label="Title" error="Title is required"/>)

        const message = screen.getByRole("alert")

        expect(message).toHaveTextContent(/^Title is required$/)
    })

    it("describes the input with the hint when there is no error", () => {
        render(<TextField label="Title" hint="Max 200 characters"/>)

        const input = screen.getByRole("textbox", {name: "Title"})

        expect(input).toHaveAccessibleDescription("Max 200 characters")
        expect(input).not.toHaveAttribute("aria-invalid")
    })

    it("shows the error instead of the hint", () => {
        render(<TextField label="Title" error="Title is required" hint="Max 200 characters"/>)

        const input = screen.getByRole("textbox", { name: "Title" })

        expect(input).toHaveAttribute("aria-invalid", "true")
        expect(input).toHaveAccessibleDescription("Title is required")
        expect(screen.queryByText("Max 200 characters")).not.toBeInTheDocument()
    })
})