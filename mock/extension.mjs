/**
 * What this demo's Drupal answers that the mock's recording does not.
 *
 * Two buttons on Mercury Demo's front page have no address in Drupal CMS's own
 * template: they are for the site's editor to fill in. This gives them one, as
 * an editor would. The recording itself is unchanged.
 *
 * Loaded by `decoupled-drupal-mock serve --extension`: scripts/start.mjs.
 */

/** The address of each button, by its component's ID on the page. */
const ADDRESSES = {
  // View documentation
  '151bb462-5936-437b-a71b-091e627783d0': 'https://git.drupalcode.org/project/mercury',
  // Get started, beside "Install the Mercury Demo with Drupal CMS"
  'e8a33511-9af5-41bf-8008-e58202d90482': 'https://www.drupal.org/project/mercury_demo',
}

/** An answer's body as an object: the engine may hand back either. */
const parsed = (body) => (typeof body === 'string' ? JSON.parse(body) : body)

/** A component with its address, where it has none of its own. */
const addressed = (component) => {
  const href = ADDRESSES[component.uuid]
  const values = component.inputs_resolved
  return href && values && !values.href
    ? { ...component, inputs_resolved: { ...values, href } }
    : component
}

/** A Canvas page with its buttons' addresses. */
const page = (resource) => {
  const { attributes } = resource
  return attributes && Array.isArray(attributes.components)
    ? {
        ...resource,
        attributes: { ...attributes, components: attributes.components.map(addressed) },
      }
    : resource
}

export default {
  name: 'mercury',

  answer: ({ method, path }, next) => {
    const answered = next()
    if (
      method !== 'GET' ||
      answered.status !== 200 ||
      !/\/jsonapi\/canvas_page\/canvas_page(\/[^/]+)?$/.test(path)
    ) {
      return answered
    }
    const document = parsed(answered.body)
    const data = Array.isArray(document.data) ? document.data.map(page) : page(document.data)
    return { ...answered, body: { ...document, data } }
  },
}
