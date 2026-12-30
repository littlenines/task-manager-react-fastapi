import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Icon } from "@/components/icons/Icon"

describe("Icon", () => {
  it("is hidden from screen readers without a label", () => {
    render(<Icon />)
    expect(screen.queryByRole("img")).not.toBeInTheDocument()
  })

  it("is an image named by aria-label", () => {
    render(<Icon aria-label="Due date" />)
    expect(screen.getByRole("img", { name: "Due date" })).toBeInTheDocument()
  })

  it("is an image named by aria-labelledby", () => {
    render(
      <>
        <span id="icon-label">Due date</span>
        <Icon aria-labelledby="icon-label" />
      </>,
    )
    expect(screen.getByRole("img", { name: "Due date" })).toBeInTheDocument()
  })
})
