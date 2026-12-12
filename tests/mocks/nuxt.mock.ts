import { vi } from 'vitest'

// Mock Nuxt composables. vi.hoisted keeps the object available to the
// hoisted vi.mock factory below (a hoisted value cannot be exported directly).
const { mockNuxtComposables } = vi.hoisted(() => ({ mockNuxtComposables: {
  useNuxtApp: () => ({
    $vuetify: {
      theme: {
        current: {
          dark: true,
        },
      },
    },
  }),
} }))

export { mockNuxtComposables }

// vi.mock is hoisted, so it must live at module top level (Vitest 5 rejects
// nested calls). Importing this module is what registers the mock.
vi.mock('#app', () => mockNuxtComposables)

// Kept for existing call sites; the mock is registered on import.
export const setupNuxtMocks = () => {}
