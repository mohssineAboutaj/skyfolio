<script setup lang="ts">
import type { AboutTab, AboutBasicInfo } from "~/types/general"
import FlatCard from "./FlatCard.vue"

// stores
const { getInfo, getEducations, getCertifications } = useAboutInfoStore()
const { revealSection } = useGsap()

const tab = ref(null)
let motionWired = false

const info = computed(() => getInfo)
const educations = computed(() => getEducations)
const certificates = computed(() => getCertifications)

const aboutBasicInfos = computed<AboutBasicInfo[]>(() => [
  {
    title: "Full Name",
    subtitle: getInfo.fullName,
    icon: "mdi-account",
  },
  {
    title: "Email",
    subtitle: getInfo.email,
    icon: "mdi-email",
  },
  {
    title: "Jobs",
    subtitle: getInfo.jobs.join(", "),
    icon: "mdi-briefcase",
  },
  {
    title: "Address",
    subtitle: getInfo.address,
    icon: "mdi-map-marker",
  },
])

const tabs: AboutTab[] = [
  { name: "Information", value: "info", icon: "mdi-information" },
  { name: "Education", value: "education", icon: "mdi-school" },
  { name: "Certificates", value: "certificates", icon: "mdi-certificate" },
]

watch(
  () => aboutBasicInfos.value.length,
  async (len) => {
    if (!len || motionWired) return
    motionWired = true
    await nextTick()
    revealSection("#about", {
      childSelector: "[data-animate-child]",
    })
  },
  { immediate: true },
)
</script>

<template>
  <v-card id="about" variant="text" class="section-shell my-16" elevation="0">
    <v-row>
      <v-col cols="12" md="4" data-animate-child>
        <FlatCard title="About Me">
          <v-list lines="two">
            <v-list-item
              v-for="basic in aboutBasicInfos"
              :key="basic.title"
              :title="basic.title"
              :subtitle="basic.subtitle"
              :aria-label="basic.title"
            >
              <template v-slot:prepend>
                <v-avatar color="primary">
                  <v-icon color="white">{{ basic.icon }}</v-icon>
                </v-avatar>
              </template>
            </v-list-item>
          </v-list>
        </FlatCard>
      </v-col>
      <v-col cols="12" md="8" data-animate-child>
        <v-tabs
          v-model="tab"
          color="primary"
          align-tabs="end"
          grow
          class="mb-4"
        >
          <v-tab
            v-for="tabItem in tabs"
            :key="tabItem.value"
            :value="tabItem.value"
            :aria-label="tabItem.name"
          >
            <v-icon class="hidden-md-and-up">{{ tabItem.icon }}</v-icon>
            <span class="hidden-sm-and-down">{{ tabItem.name }}</span>
          </v-tab>
        </v-tabs>

        <v-window v-model="tab" class="px-2">
          <v-window-item value="info">
            <p class="text-sm-h5 text-md-h6" v-html="info.description"></p>
          </v-window-item>

          <v-window-item value="education">
            <v-container fluid>
              <v-timeline align="start">
                <v-timeline-item
                  v-for="education in educations"
                  :key="education.id"
                  size="small"
                  dot-color="primary"
                >
                  <template v-slot:opposite>
                    <div class="pt-1 headline font-weight-bold">
                      {{ education.year }}
                    </div>
                  </template>
                  <div>
                    <h2
                      class="mt-n1 headline font-weight-regular mb-4 text-primary"
                    >
                      {{ education.enterprise }}
                    </h2>
                    <h4>{{ education.title }}</h4>
                  </div>
                </v-timeline-item>
              </v-timeline>
            </v-container>
          </v-window-item>
          <v-window-item value="certificates">
            <v-container fluid>
              <v-timeline align="start" side="end">
                <v-timeline-item
                  v-for="certificate in certificates"
                  :key="certificate.id"
                  size="small"
                  dot-color="primary"
                >
                  <template v-slot:opposite>
                    <div class="pt-1 headline font-weight-bold">
                      {{ certificate.year }}
                    </div>
                  </template>
                  <div>
                    <h2
                      class="mt-n1 headline font-weight-regular mb-4 text-primary text-capitalize"
                    >
                      {{ certificate.enterprise }}
                    </h2>
                    <h4 class="headline mb-4">
                      {{ certificate.title }}
                    </h4>
                    <v-btn
                      color="info"
                      variant="tonal"
                      block
                      :href="certificate.url"
                      target="_blank"
                    >
                      View Certificate
                    </v-btn>
                  </div>
                </v-timeline-item>
              </v-timeline>
            </v-container>
          </v-window-item>
        </v-window>
      </v-col>
    </v-row>
  </v-card>
</template>
