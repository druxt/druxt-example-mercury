<template>
  <div class="border-t border-line">
    <slot name="accordion_content" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  // The accordions inside share a name, so opening one closes the others.
  provide() {
    return { accordionGroup: `accordion-${this.canvas.uuid}` }
  },
}
</script>
