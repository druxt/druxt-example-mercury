<template>
  <figure class="flex flex-col gap-4 border-l-4 border-primary pl-6">
    <blockquote class="text-xl">{{ text }}</blockquote>
    <figcaption class="flex flex-col">
      <cite class="font-semibold not-italic">{{ citeName }}</cite>
      <span class="text-sm text-slate-600"><MercuryLink :url="citeUrl" class="underline underline-offset-2">{{ citeText }}</MercuryLink></span>
    </figcaption>
  </figure>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    citeName: { type: String, default: '' },
    citeText: { type: String, default: '' },
    citeUrl: { type: String, default: '' },
    text: { type: String, default: '' },
  },
}
</script>
