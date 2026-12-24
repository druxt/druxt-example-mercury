<template>
  <figure class="flex flex-col gap-2">
    <!-- A video that plays by itself is one a browser only allows when muted,
         and playsinline keeps it in the page on a phone. -->
    <video
      v-if="file"
      class="w-full rounded-lg"
      :src="file"
      :poster="still || undefined"
      :autoplay="autoplay"
      :controls="controls"
      :loop="loop"
      :muted="muted"
      playsinline
      preload="metadata"
      :aria-label="caption || undefined"
    />
    <figcaption v-if="caption" class="text-sm text-slate-600">{{ caption }}</figcaption>
  </figure>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { source } from '~/utils/mercury'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    autoplay: { type: Boolean, default: false },
    caption: { type: String, default: '' },
    controls: { type: Boolean, default: true },
    loop: { type: Boolean, default: false },
    media: { type: Object, default: () => ({}) },
    muted: { type: Boolean, default: false },
    poster: { type: Object, default: () => ({}) },
  },
  computed: {
    file: ({ media }) => source(media),
    still: ({ poster }) => source(poster),
  },
}
</script>
