<template>
  <article
    class="relative flex overflow-hidden rounded-lg"
    :class="[surface, orientation === 'horizontal' ? 'flex-col sm:flex-row' : 'flex-col', framed ? 'gap-4 p-4' : '']"
  >
    <MercuryMedia
      v-if="media.src"
      :media="media"
      class="aspect-[4/3] object-cover"
      :class="[orientation === 'horizontal' ? 'w-full sm:w-2/5' : 'w-full', framed ? 'rounded-md' : '']"
    />
    <div class="flex flex-col gap-2" :class="[framed ? '' : 'p-6', isTextCentered ? 'items-center text-center' : '']">
      <component :is="`h${level}`" class="text-xl font-semibold">
        <!-- The link's ::after covers the card, so all of it can be clicked. -->
        <MercuryLink :url="url" class="after:absolute after:inset-0 after:content-['']">{{ headingText }}</MercuryLink>
      </component>
      <p v-if="text">{{ text }}</p>
    </div>
  </article>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { SURFACE } from '~/utils/mercury'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    background: { type: String, default: 'default' },
    headingText: { type: String, default: '' },
    isTextCentered: { type: Boolean, default: false },
    level: { type: [Number, String], default: 3 },
    media: { type: Object, default: () => ({}) },
    orientation: { type: String, default: 'vertical' },
    text: { type: String, default: '' },
    url: { type: String, default: '' },
  },
  computed: {
    // Canvas names this input `style`. Vue keeps that name for itself, so the
    // value is read from the instance.
    framed: ({ canvas }) => (canvas.inputs || {}).style !== 'full',
    surface: ({ background }) => SURFACE[background] || SURFACE.default,
  },
}
</script>
