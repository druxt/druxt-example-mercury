<template>
  <div class="flex items-center justify-center p-8" :class="[surface, corners]">
    <MercuryLink v-if="media.src" :url="url">
      <MercuryMedia :media="media" class="max-h-16 w-auto object-contain" />
    </MercuryLink>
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
    url: { type: String, default: '' },
  },
  computed: {
    corners: ({ borderRadius }) => RADIUS[borderRadius],
    surface: ({ backgroundColor }) => SURFACE[backgroundColor] || SURFACE.muted,
  },
}
</script>
