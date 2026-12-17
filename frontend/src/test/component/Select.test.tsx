import { it, describe, expect, vi } from "vitest"
import userEvent from "@testing-library/user-event"
import { screen, render } from "@testing-library/react"
import Select from "@/components/ui/Select"

const options = [
  { name: "Learning", count: 3 },
  { name: "Work", count: 2 },
  { name: "Home", count: 1 },
]

describe("Select", () => {
  it("renders the select field", () => {
    render(
      <Select
        label="Learning"
        options={options}
        value="Learning"
        onChange={() => {}}
        onNew={() => console.log("show the project name field")}
      />,
    )

    const select = screen.getByRole("combobox", { name: "Learning" })

    expect(select).toBeInTheDocument()
  })

  it("it wont open options when disabled", async () => {
    const user = userEvent.setup()
    render(
      <Select
        disabled
        label="Learning"
        options={options}
        value="Learning"
        onChange={() => {}}
        onNew={() => console.log("show the project name field")}
      />,
    )

    const select = screen.getByRole("combobox", { name: "Learning" })

    await user.click(select)

    expect(select).toHaveAttribute("aria-expanded", "false")
  })

  it("opens options on click", async () => {
    const user = userEvent.setup()

    render(
      <Select
        label="Learning"
        options={options}
        value="Learning"
        onChange={() => {}}
        onNew={() => console.log("show the project name field")}
      />,
    )

    const select = screen.getByRole("combobox", { name: "Learning" })

    await user.click(select)

    expect(select).toHaveAttribute("aria-expanded", "true")

    const popup = await screen.findByTestId("popup")

    expect(popup).toBeInTheDocument()
  })

  it("calls onChange and closes when an option is clicked", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<Select label="Project" options={options} value="Learning" onChange={onChange} onNew={() => {}} />)

    await user.click(screen.getByRole("combobox"))
    await user.click(screen.getByRole("option", { name: /Work/ }))

    expect(onChange).toHaveBeenCalledWith("Work")
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
  })

  it("calls onNew when New project is clicked", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const onNew = vi.fn()

    render(<Select label="Project" options={options} value="Learning" onChange={onChange} onNew={onNew} />)

    await user.click(screen.getByRole("combobox"))
    await user.click(screen.getByRole("option", { name: /New project/ }))

    expect(onNew).toHaveBeenCalledOnce()
    expect(onChange).not.toHaveBeenCalled()
  })

  it("marks the current value as selected", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const onNew = vi.fn()

    render(<Select label="Project" options={options} value="Work" onChange={onChange} onNew={onNew} />)

    await user.click(screen.getByRole("combobox"))

    expect(screen.getByRole("option", { selected: true })).toHaveTextContent("Work")
  })

  it("picks an option with the keyboard", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const onNew = vi.fn()

    render(<Select label="Project" options={options} value="Learning" onChange={onChange} onNew={onNew} />)

    await user.tab()
    await user.keyboard("{Enter}{ArrowDown}{Enter}")

    expect(onChange).toHaveBeenCalledWith("Work")
  })

  it("closes on Escape without picking", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const onNew = vi.fn()

    render(<Select label="Project" options={options} value="Learning" onChange={onChange} onNew={onNew} />)

    await user.click(screen.getByRole("combobox"))
    await user.keyboard("{Escape}")

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    expect(onChange).not.toHaveBeenCalled()
  })
})
