<template>
  <figure
    class="flex flex-col gap-6 rounded-lg p-8"
    :class="[inverted ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground', align === 'center' ? 'items-center text-center' : '']"
  >
    <blockquote class="text-lg">{{ text }}</blockquote>
    <figcaption class="flex items-center gap-4">
      <MercuryMedia v-if="media.src" :media="media" class="h-12 w-12 rounded-full object-cover text-xs" />
      <span class="flex flex-col text-left">
        <cite class="font-semibold not-italic">{{ citeName }}</cite>
        <span class="text-sm opacity-80"><MercuryLink :url="citeUrl" class="underline underline-offset-2">{{ citeText }}</MercuryLink></span>
      </span>
    </figcaption>
  </figure>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    align: { type: String, default: 'left' },
    citeName: { type: String, default: '' },
    citeText: { type: String, default: '' },
    citeUrl: { type: String, default: '' },
    media: { type: Object, default: () => ({}) },
    text: { type: String, default: '' },
  },
  computed: {
    // Canvas names this input `style`. Vue keeps that name for itself, so the
    // value is read from the instance.
    inverted: ({ canvas }) => (canvas.inputs || {}).style === 'inverted',
  },
}
</script>
