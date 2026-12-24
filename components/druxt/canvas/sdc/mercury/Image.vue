<template>
  <figure class="flex flex-col gap-2">
    <MercuryMedia v-if="media.src" :media="media" class="h-auto w-full object-cover" :class="[shape, corners]" />
    <figcaption v-if="caption" class="text-sm text-slate-600">{{ caption }}</figcaption>
  </figure>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RADIUS, RATIO } from '~/utils/mercury'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    caption: { type: String, default: '' },
    media: { type: Object, default: () => ({}) },
    radius: { type: String, default: '' },
    size: { type: String, default: '' },
  },
  computed: {
    corners: ({ radius }) => RADIUS[radius],
    shape: ({ size }) => RATIO[size],
  },
}
</script>
