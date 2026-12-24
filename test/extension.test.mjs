import { describe, expect, test } from '@jest/globals'

import extension from '../mock/extension.mjs'

const DOCUMENTATION = '151bb462-5936-437b-a71b-091e627783d0'
const STARTED = 'e8a33511-9af5-41bf-8008-e58202d90482'

const button = (uuid, values = {}) => ({ uuid, inputs_resolved: { label: 'A button', ...values } })
const resource = (...components) => ({ id: 'home', attributes: { components } })

const ask = (data, { method = 'GET', path = '/jsonapi/canvas_page/canvas_page', ...answer } = {}) =>
  extension.answer({ method, path }, () => ({
    status: 200,
    headers: { 'content-language': 'en' },
    body: JSON.stringify({ data }),
    ...answer,
  }))

const addresses = ({ attributes }) => attributes.components.map((c) => c.inputs_resolved.href)

describe("the mock's front page", () => {
  test('gives its two buttons an address, and no other component one', () => {
    const answer = ask([resource(button(DOCUMENTATION), button(STARTED), button('another'))])
    expect(addresses(answer.body.data[0])).toEqual([
      'https://git.drupalcode.org/project/mercury',
      'https://www.drupal.org/project/mercury_demo',
      undefined,
    ])
    expect(answer.headers).toEqual({ 'content-language': 'en' })
  })

  test('gives them one when the page is asked for by its ID', () => {
    const path = '/en/jsonapi/canvas_page/canvas_page/home'
    expect(addresses(ask(resource(button(STARTED)), { path }).body.data)).toEqual([
      'https://www.drupal.org/project/mercury_demo',
    ])
  })

  test('keeps an address the recording has', () => {
    const answer = ask([resource(button(STARTED, { href: '/recorded' }))])
    expect(addresses(answer.body.data[0])).toEqual(['/recorded'])
  })

  test('leaves a page with no components as it is', () => {
    const plain = { id: 'home', attributes: { title: 'Home' } }
    expect(ask([plain]).body.data).toEqual([plain])
  })

  test.each([
    ['another resource', { path: '/jsonapi/node/page' }],
    ['a write', { method: 'POST' }],
    ['an error', { status: 404 }],
  ])('leaves %s as it is', (_, options) => {
    const data = [resource(button(STARTED))]
    expect(ask(data, options).body).toBe(JSON.stringify({ data }))
  })
})
