<template>
  <MercuryIcon :name="icon" :class="size" />
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'
import { ICON_SIZE } from '~/utils/mercury'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    icon: { type: String, default: '' },
    iconSize: { type: String, default: 'medium' },
  },
  computed: {
    size: ({ iconSize }) => ICON_SIZE[iconSize] || ICON_SIZE.medium,
  },
}
</script>
