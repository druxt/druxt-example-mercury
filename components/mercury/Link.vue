<!-- What is inside it, as a link when there is an address, and with nothing
     around it when there is none. -->
<script>
import { internal, linkable } from '~/utils/mercury'

export default {
  functional: true,
  props: {
    url: { type: String, default: '' },
  },
  render(h, { children, data, props: { url } }) {
    if (!linkable(url)) return children
    return internal(url)
      ? h('NuxtLink', { ...data, props: { to: url } }, children)
      : h('a', { ...data, attrs: { ...data.attrs, href: url } }, children)
  },
}
</script>
