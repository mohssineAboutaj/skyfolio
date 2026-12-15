import { describe, it, expect } from "vitest"
import info from "~/data/about/info.data"
import projects from "~/data/projects.data"
import { getToolbarTitle } from "~/utils/toolbarTitle"

describe("getToolbarTitle", () => {
  it("uses the full name on the home page and unknown routes", () => {
    expect(getToolbarTitle("/")).toBe(info.fullName)
    expect(getToolbarTitle("/nope")).toBe(info.fullName)
    expect(getToolbarTitle("/projects/not-a-real-project")).toBe(info.fullName)
  })

  it("names the projects pages, with or without a trailing slash", () => {
    const project = projects.find((p) => p.visible)!
    expect(getToolbarTitle("/projects")).toBe("Projects")
    expect(getToolbarTitle("/projects/")).toBe("Projects")
    expect(getToolbarTitle(`/projects/${project.slug}`)).toBe(project.title)
    expect(getToolbarTitle(`/projects/${project.slug}/`)).toBe(project.title)
  })
})
