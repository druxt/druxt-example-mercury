<template>
  <!-- The resolved input: Canvas has passed it through its own text format,
       which allows paragraphs, lists, links and emphasis, and nothing else. -->
  <div class="rich-text" :class="[size, color]" v-html="text" />
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { TEXT_COLOR } from '~/utils/mercury'

// The sizes are Tailwind's own class names, so the value Drupal sends is the
// class. They are listed here so that UnoCSS writes them.
const SIZES = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl']

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    text: { type: String, default: '' },
    textColor: { type: String, default: 'default' },
    textSize: { type: String, default: 'normal' },
  },
  computed: {
    color: ({ textColor }) => TEXT_COLOR[textColor],
    size: ({ textSize }) => (SIZES.includes(textSize) ? textSize : 'text-base'),
  },
}
</script>
