<script setup lang="ts">
import { getPeriodDuration, isCurrentPeriod } from "~/utils/experiencePeriod"

// Roles visible before "Show all"; the rest stay in the HTML, hidden.
const INITIAL_COUNT = 3

const { getBySlug } = useProjectsStore()
const experiences = useExperiencesStore().getAll.map((job) => ({
  ...job,
  isCurrent: isCurrentPeriod(job.period),
  details: [getPeriodDuration(job.period), job.engagement, job.location]
    .filter(Boolean)
    .join(" · "),
  projects: (job.projectSlugs ?? []).flatMap((slug) => getBySlug(slug) ?? []),
}))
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
          width="100%"
          :dot-color="job.isCurrent ? 'secondary' : 'grey-darken-1'"
          :icon="job.isCurrent ? 'mdi-briefcase' : undefined"
          :fill-dot="job.isCurrent"
        >
          <v-card
            tag="article"
            variant="text"
            rounded="0"
            class="elevation-0"
            data-animate-child
          >
            <v-row no-gutters>
              <v-col cols="12" md="3" class="pe-md-6 mb-1">
                <div class="text-body-1 font-weight-bold">
                  {{ job.period }}
                </div>
                <div class="text-body-2 text-medium-emphasis">
                  {{ job.details }}
                </div>
                <v-chip
                  v-if="job.isCurrent"
                  color="success"
                  size="x-small"
                  class="mt-1"
                >
                  Current
                </v-chip>
              </v-col>

              <v-col cols="12" md="9">
                <v-card-title tag="h3" class="job-title text-wrap pa-0">
                  {{ job.title }}
                </v-card-title>
                <v-card-subtitle class="job-company text-secondary pa-0">
                  {{ job.company }}
                </v-card-subtitle>

                <v-list density="compact" bg-color="transparent" class="py-2">
                  <v-list-item
                    v-for="(bullet, idx) in job.bullets"
                    :key="`${job.id}-b-${idx}`"
                    class="job-bullet px-0"
                    min-height="0"
                    prepend-gap="12"
                  >
                    <template #prepend>
                      <v-icon
                        icon="mdi-check"
                        size="small"
                        color="secondary"
                      />
                    </template>
                    {{ bullet }}
                  </v-list-item>
                </v-list>

                <div v-if="job.stack?.length" class="d-flex flex-wrap ga-1">
                  <v-chip
                    v-for="tech in job.stack"
                    :key="`${job.id}-${tech}`"
                    size="small"
                    variant="tonal"
                  >
                    {{ tech }}
                  </v-chip>
                </div>

                <div
                  v-if="job.projects.length"
                  class="d-flex flex-wrap ga-1 mt-2 ml-n2"
                >
                  <v-btn
                    v-for="project in job.projects"
                    :key="project.id"
                    :to="`/projects/${project.slug}`"
                    variant="text"
                    color="secondary"
                    size="small"
                    class="px-2"
                    append-icon="mdi-arrow-right"
                  >
                    {{ project.title }}
                  </v-btn>
                </div>
              </v-col>
            </v-row>
          </v-card>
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

<style scoped>
/* Undo the global VCardTitle / VCardSubtitle defaults (vuetify.config.ts),
   which are utility classes and so can only be overridden with !important */
.job-title {
  margin-bottom: 0 !important;
}

.job-company {
  margin-bottom: 0 !important;
  opacity: 1;
}

.job-bullet :deep(.v-list-item__prepend) {
  align-self: start;
  padding-top: 2px;
}
</style>
