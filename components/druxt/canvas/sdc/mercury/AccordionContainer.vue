<template>
  <div class="border-t border-line">
    <slot name="accordion_content" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
}
</script>
