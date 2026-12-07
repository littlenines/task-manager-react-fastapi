import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SkipLink from "@/components/ui/SkipLink";

describe("Skip link", () => {
    it("links to the main content", () => {
        render(<SkipLink/>)
        expect(screen.getByRole("link", {name: "Skip to main content"})).toHaveAttribute("href", "#main")
    })
})