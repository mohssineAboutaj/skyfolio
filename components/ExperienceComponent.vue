<script setup lang="ts">
// Roles visible before "Show all"; the rest stay in the HTML, hidden.
const INITIAL_COUNT = 3

const { getExperiences: experiences } = useAboutInfoStore()
const { revealSection, ScrollTrigger } = useGsap()
const { scrollToSection } = useScrollToSection()

const expanded = ref(false)
const hasMore = experiences.length > INITIAL_COUNT

async function toggleExpanded() {
  expanded.value = !expanded.value
  await nextTick()
  // Sections below moved, so their reveal positions must be recalculated
  ScrollTrigger.refresh()
  if (!expanded.value) scrollToSection("#experience")
}

onMounted(() => {
  revealSection("#experience", { childSelector: "[data-animate-child]" })
})
</script>

<template>
  <v-card
    v-if="experiences.length > 0"
    id="experience"
    variant="text"
    elevation="0"
    title="Experience"
    subtitle="Where I have worked and what I delivered."
    class="section-shell bg-transparent my-16"
  >
    <v-card-text>
      <v-timeline
        id="experience-list"
        side="end"
        align="start"
        density="compact"
        truncate-line="both"
      >
        <v-timeline-item
          v-for="(job, index) in experiences"
          v-show="expanded || index < INITIAL_COUNT"
          :key="job.id"
          size="small"
          dot-color="secondary"
          width="100%"
        >
          <article data-animate-child>
            <p class="text-body-2 text-medium-emphasis mb-1">
              {{ job.period }}
              <template v-if="job.location"> · {{ job.location }}</template>
            </p>
            <h3 class="text-h6">{{ job.title }}</h3>
            <p class="text-subtitle-1 text-secondary mb-2">{{ job.company }}</p>
            <ul class="text-body-1 mb-3 pl-4">
              <li
                v-for="(bullet, idx) in job.bullets"
                :key="`${job.id}-b-${idx}`"
                class="mb-1"
              >
                {{ bullet }}
              </li>
            </ul>
            <div v-if="job.stack?.length" class="d-flex flex-wrap ga-1">
              <v-chip
                v-for="tech in job.stack"
                :key="`${job.id}-${tech}`"
                size="small"
                variant="tonal"
                color="secondary"
              >
                {{ tech }}
              </v-chip>
            </div>
          </article>
        </v-timeline-item>
      </v-timeline>

      <div v-if="hasMore" class="text-center mt-6">
        <v-btn
          variant="tonal"
          color="secondary"
          :append-icon="expanded ? 'mdi-chevron-up' : 'mdi-chevron-down'"
          :aria-expanded="expanded"
          aria-controls="experience-list"
          @click="toggleExpanded"
        >
          {{ expanded ? "Show less" : `Show all ${experiences.length} roles` }}
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>
