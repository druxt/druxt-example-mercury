// The stylesheet UnoCSS writes from the classes in the site's components.
import 'uno.css'

// The first edit after a start replaces the stylesheet's module, which does
// not take an update by itself. Without this the browser reloads the page.
if (module.hot) {
  module.hot.accept('uno.css', () => {
    require('uno.css')
  })
}
