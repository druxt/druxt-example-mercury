/**
 * Opens a link to another site in a new tab.
 *
 * The links in Drupal's text are plain HTML, so the layout listens for a click
 * on any link and this sets where it opens. A preview, such as StackBlitz's,
 * shows the site in a frame, and many sites refuse to open in one.
 *
 * @param {MouseEvent} event - A click, before the browser follows the link.
 */
export const openElsewhere = ({ target }) => {
  const link = target.closest('a[href]')
  if (!link || !/^https?:$/.test(link.protocol)) return
  if (link.host === window.location.host) return
  link.target = '_blank'
  link.rel = 'noopener'
}
