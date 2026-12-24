<template>
  <!-- The browser's own disclosure: it opens and closes with no script. -->
  <details class="group border-b border-line" :name="accordionGroup" :open="openByDefault">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
      <component :is="`h${headingLevel}`" class="text-lg font-medium">{{ title }}</component>
      <span class="text-2xl leading-none text-slate-500 group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <div class="pb-6">
      <slot name="accordion_content" />
    </div>
  </details>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  inject: { accordionGroup: { default: null } },
  props: {
    headingLevel: { type: [Number, String], default: 3 },
    openByDefault: { type: Boolean, default: false },
    title: { type: String, default: '' },
  },
}
</script>
