import { vi } from 'vitest'

// The mock objects are built in vi.hoisted so the hoisted vi.mock factories
// below can use them (a hoisted value cannot be exported directly).
const { mockVuetify, mockVuetifyComponents, mockVuetifyDirectives } = vi.hoisted(() => ({
// Mock Vuetify main
mockVuetify: {
  createVuetify: vi.fn(() => ({})),
},

// Mock Vuetify components
mockVuetifyComponents: {
  VCard: {
    name: 'VCard',
    template: '<div class="v-card"><slot /></div>',
    props: ['title', 'subtitle', 'elevation', 'class'],
  },
  VCardText: {
    name: 'VCardText',
    template: '<div class="v-card-text"><slot /></div>',
    props: ['class'],
  },
  VCardTitle: {
    name: 'VCardTitle',
    template: '<div class="v-card-title"><slot /></div>',
    props: ['class'],
  },
  VRow: {
    name: 'VRow',
    template: '<div class="v-row"><slot /></div>',
    props: ['class'],
  },
  VCol: {
    name: 'VCol',
    template: '<div class="v-col"><slot /></div>',
    props: ['cols', 'sm', 'md', 'lg', 'class'],
  },
  VProgressLinear: {
    name: 'VProgressLinear',
    template: '<div class="v-progress-linear"></div>',
    props: ['modelValue', 'color', 'height'],
  },
  VRating: {
    name: 'VRating',
    template: '<div class="v-rating"></div>',
    props: ['modelValue', 'length', 'density', 'size', 'color', 'activeColor', 'readonly'],
  },
  VSkeletonLoader: {
    name: 'VSkeletonLoader',
    template: '<div class="v-skeleton-loader"></div>',
    props: ['type'],
  },
},

// Mock Vuetify directives
mockVuetifyDirectives: {
  Ripple: { name: 'Ripple' },
  ClickOutside: { name: 'ClickOutside' },
},
}))

export { mockVuetify, mockVuetifyComponents, mockVuetifyDirectives }

// vi.mock is hoisted, so it must live at module top level (Vitest 5 rejects
// nested calls). Importing this module is what registers the mocks.
vi.mock('vuetify', () => mockVuetify)
vi.mock('vuetify/components', () => mockVuetifyComponents)
vi.mock('vuetify/directives', () => mockVuetifyDirectives)

// Kept for existing call sites; the mocks are registered on import.
export const setupVuetifyMocks = () => {} 