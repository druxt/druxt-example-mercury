<template>
  <section class="relative isolate overflow-hidden" :class="[surface, media.src ? 'bg-slate-800 text-white' : '']">
    <template v-if="media.src">
      <MercuryMedia :media="media" backdrop class="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div class="absolute inset-0 -z-10 bg-black" :style="{ opacity: shade }" />
    </template>
    <div class="page-width">
      <div class="flex flex-col gap-4 py-16" :class="side">
        <component :is="`h${level}`" class="heading-responsive-4xl font-semibold tracking-tight">
          {{ headingText }}
        </component>
        <p v-if="text" class="max-w-2xl text-lg">{{ text }}</p>
        <div v-if="$scopedSlots.actions" class="mt-2 flex flex-wrap gap-4">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { SURFACE } from '~/utils/mercury'

const SIDE = {
  left: 'items-start',
  center: 'items-center text-center',
  right: 'items-end text-right',
}

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    backgroundColor: { type: String, default: '' },
    headingText: { type: String, default: '' },
    level: { type: [Number, String], default: 2 },
    media: { type: Object, default: () => ({}) },
    overlayOpacity: { type: String, default: '0%' },
    text: { type: String, default: '' },
    textAlign: { type: String, default: 'left' },
  },
  computed: {
    shade: ({ overlayOpacity }) => (parseFloat(overlayOpacity) || 0) / 100,
    side: ({ textAlign }) => SIDE[textAlign] || SIDE.left,
    surface: ({ backgroundColor }) => (backgroundColor ? SURFACE[backgroundColor] : ''),
  },
}
</script>
