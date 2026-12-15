import { describe, it, expect, beforeEach } from "vitest"
import { createPinia, setActivePinia } from "pinia"
import { useExperiencesStore } from "~/stores/experiences"
import experiences from "~/data/experiences.data"

describe("Experiences Store", () => {
  beforeEach(() => setActivePinia(createPinia()))

  it("returns every role in data order", () => {
    expect(useExperiencesStore().getAll).toEqual(experiences)
  })
})
