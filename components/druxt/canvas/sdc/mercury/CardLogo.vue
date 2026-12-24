<template>
  <div class="flex items-center justify-center p-8" :class="[surface, corners]">
    <MercuryMedia v-if="media.src" :media="media" class="max-h-16 w-auto object-contain" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RADIUS, SURFACE } from '~/utils/mercury'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    backgroundColor: { type: String, default: 'muted' },
    borderRadius: { type: String, default: 'medium' },
    media: { type: Object, default: () => ({}) },
  },
  computed: {
    corners: ({ borderRadius }) => RADIUS[borderRadius],
    surface: ({ backgroundColor }) => SURFACE[backgroundColor] || SURFACE.muted,
  },
}
</script>
