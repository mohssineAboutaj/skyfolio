import { defineStore } from "pinia"
import experiences from "~/data/experiences.data"

export const useExperiencesStore = defineStore("experiences", {
  state: () => ({ experiences }),
  getters: {
    getAll: (state) => state.experiences,
  },
})
