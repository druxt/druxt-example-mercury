<template>
  <div class="grid items-center gap-8 md:grid-cols-2" :class="gap" :style="space">
    <div class="flex flex-col gap-6" :class="justify">
      <slot name="hero_slot" />
    </div>
    <MercuryMedia
      v-if="media.src"
      :media="media"
      class="h-auto w-full object-cover"
      :class="[shape, corners, narrow, imagePosition === 'left' ? 'md:order-first' : '']"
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
    heroFlexDirectionMobile: { type: String, default: 'vertical' },
    heroFlexGap: { type: String, default: 'large' },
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
    gap: ({ heroFlexGap }) => (heroFlexGap === 'extra-large' ? 'md:gap-24' : 'md:gap-16'),
    justify: ({ justifyContent }) => JUSTIFY[justifyContent] || JUSTIFY.center,
    // On a phone the picture is above the content, or below it when reversed.
    narrow: ({ heroFlexDirectionMobile }) =>
      heroFlexDirectionMobile === 'vertical-reverse' ? '' : 'max-md:order-first',
    shape: ({ imageSize }) => RATIO[imageSize],
    space: ({ paddingBlockEnd, paddingBlockStart }) => ({
      paddingBlockStart: length(paddingBlockStart),
      paddingBlockEnd: length(paddingBlockEnd),
    }),
  },
}
</script>
