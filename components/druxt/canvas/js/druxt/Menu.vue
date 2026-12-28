<!-- A code component, "Druxt menu": one of Drupal's menus, by its name,
     drawn by Druxt's own menu component. -->
<template>
  <div>
    <DruxtExampleNote
      class="mb-6"
      :match="`/jsonapi/menu_items/${menu}`"
      file="components/druxt/canvas/js/druxt/Menu.vue"
      body="An editor placed this menu in the page. Canvas sends only the menu's name, and Druxt Menu asks Drupal for its links in a request of its own. The same file draws the list here and in the header."
    />
    <nav :aria-label="`${menu} menu`">
      <DruxtMenu :name="menu" />
    </nav>
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    menu: { type: String, default: 'main' },
  },
}
</script>
