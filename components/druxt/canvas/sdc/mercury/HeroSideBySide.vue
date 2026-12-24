<template>
  <div class="grid items-center gap-8 md:grid-cols-2 md:gap-16" :style="space">
    <div class="flex flex-col gap-6" :class="justify">
      <slot name="hero_slot" />
    </div>
    <MercuryMedia
      v-if="media.src"
      :media="media"
      class="h-auto w-full object-cover"
      :class="[shape, corners, imagePosition === 'left' ? 'md:order-first' : '']"
    />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { RADIUS, RATIO, length } from '~/utils/mercury'

const JUSTIFY = { start: 'self-start', center: 'self-center', end: 'self-end' }

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    imagePosition: { type: String, default: 'right' },
    imageRadius: { type: String, default: '' },
    imageSize: { type: String, default: '' },
    justifyContent: { type: String, default: 'center' },
    media: { type: Object, default: () => ({}) },
    paddingBlockEnd: { type: [String, Number], default: 0 },
    paddingBlockStart: { type: [String, Number], default: 0 },
  },
  computed: {
    corners: ({ imageRadius }) => RADIUS[imageRadius],
    justify: ({ justifyContent }) => JUSTIFY[justifyContent] || JUSTIFY.center,
    shape: ({ imageSize }) => RATIO[imageSize],
    space: ({ paddingBlockEnd, paddingBlockStart }) => ({
      paddingBlockStart: length(paddingBlockStart),
      paddingBlockEnd: length(paddingBlockEnd),
    }),
  },
}
</script>
