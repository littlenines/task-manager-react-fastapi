import { describe, expect, it } from "vitest"
import type { Task } from "@/types/task"
import { getProjects, matchProject } from "@/utils/tasks"

const task = (id: number, project: string): Task => ({ id, title: "Test", project, due: null, done: false })

describe("getProjects", () => {
  it("always has the three default projects", () => {
    expect(getProjects([])).toEqual([
      { name: "Home", count: 0 },
      { name: "Learning", count: 0 },
      { name: "Work", count: 0 },
    ])
  })

  it("adds the projects from the tasks, counted and sorted", () => {
    const projects = getProjects([task(1, "Garden"), task(2, "Work"), task(3, "Garden")])

    expect(projects).toEqual([
      { name: "Garden", count: 2 },
      { name: "Home", count: 0 },
      { name: "Learning", count: 0 },
      { name: "Work", count: 1 },
    ])
  })
})

describe("matchProject", () => {
  const projects = [{ name: "Work" }, { name: "Home" }]

  it("reuses the existing spelling", () => {
    expect(matchProject(projects, " work ")).toBe("Work")
  })

  it("keeps a new name, without the spaces around it", () => {
    expect(matchProject(projects, " Garden ")).toBe("Garden")
  })
})
