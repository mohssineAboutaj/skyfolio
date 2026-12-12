import { skillsTab, type SkillsTabKey } from "~/data/skillsTab.data"
import type { Skill } from "~/types/general"

/** Filter skills for a skills tab (top / all / category). */
export function filterSkillsByTab(all: Skill[], tab: SkillsTabKey): Skill[] {
  if (tab === "top") {
    return all.filter((skill) => skill.core)
  }
  if (tab === "all") {
    return all
  }
  return all.filter((skill) => skill.categories.includes(skillsTab[tab]))
}
