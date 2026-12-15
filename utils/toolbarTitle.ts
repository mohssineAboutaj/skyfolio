import info from "~/data/about/info.data"
import projects from "~/data/projects.data"

/**
 * Toolbar title for a route path. Derived from the path rather than set by the
 * page: the toolbar renders before the page on the server, so a title set by
 * the page would be missing from the HTML and cause a hydration mismatch.
 */
export function getToolbarTitle(path: string): string {
  const [section, slug] = path.split("/").filter(Boolean)
  if (section !== "projects") return info.fullName
  if (!slug) return "Projects"
  return (
    projects.find((p) => p.visible && p.slug === slug)?.title ?? info.fullName
  )
}
