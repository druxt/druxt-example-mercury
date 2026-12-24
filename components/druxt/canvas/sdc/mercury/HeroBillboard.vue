<template>
  <!-- The picture fills the hero and the content sits over it. With no
       picture the dark ground stays, so light text can still be read. -->
  <section class="relative isolate flex overflow-hidden bg-slate-800 text-white" :class="[tall, place]">
    <MercuryMedia
      v-if="media.src"
      :media="media"
      backdrop
      class="absolute inset-0 -z-20 h-full w-full object-cover"
      :style="{ objectPosition }"
    />
    <div class="absolute inset-0 -z-10 bg-black" :style="{ opacity: shade }" />
    <div class="page-width">
      <div class="flex max-w-3xl flex-col gap-6 py-16">
        <slot name="hero_slot" />
      </div>
    </div>
  </section>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

const HEIGHT = {
  full: 'min-h-screen',
  large: 'min-h-[70vh]',
  ribbon: 'min-h-[18rem]',
}
// Where the content sits: top, center or bottom, then left, center or right.
const POSITION = {
  top: 'items-start',
  center: 'items-center',
  bottom: 'items-end',
}

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    flexPosition: { type: String, default: 'center-left' },
    height: { type: String, default: 'large' },
    media: { type: Object, default: () => ({}) },
    objectPosition: { type: String, default: 'center' },
    overlayOpacity: { type: String, default: '0%' },
  },
  computed: {
    place: ({ flexPosition }) => POSITION[String(flexPosition).split('-')[0]] || POSITION.center,
    shade: ({ overlayOpacity }) => (parseFloat(overlayOpacity) || 0) / 100,
    tall: ({ height }) => HEIGHT[height] || HEIGHT.large,
  },
}
</script>
