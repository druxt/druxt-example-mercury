<template>
  <!-- A place on the page for a link to jump to, clear of the header. -->
  <span :id="id" class="block scroll-mt-24" />
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    id: { type: String, default: undefined },
  },
}
</script>
