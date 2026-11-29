import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import app from '../app.js'

let server
let baseUrl

// Start the app on a free port before the tests, stop it after.
before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve)
  })
  baseUrl = `http://localhost:${server.address().port}`
})

after(() => server.close())

test('GET /api/health says ok and the time', async () => {
  const res = await fetch(`${baseUrl}/api/health`)
  assert.equal(res.status, 200)
  const body = await res.json()
  assert.equal(body.status, 'ok')
  assert.ok(!Number.isNaN(Date.parse(body.time)))
})

test('uptime is a number of seconds', async () => {
  // 1. Fetch /api/health and get the body
  const res = await fetch(`${baseUrl}/api/health`)
  const body = await res.json()

  // 2. Check that uptime is a number (typeof)
  assert.equal(typeof body.uptime, 'number')

  // 3. Check that it is 0 or more
  assert.ok(body.uptime >= 0)
})

test('GET /api/health/memory gives the memory in MB', async () => {
  // 1. Fetch /api/health/memory and check that the status is 200
  const res = await fetch(`${baseUrl}/api/health/memory`)
  assert.equal(res.status, 200)
  const body = await res.json()

  // 2. Check that heapUsedMb is a number
  assert.equal(typeof body.heapUsedMb, 'number')

  // 3. Check that rssMb is more than 0
  assert.ok(body.rssMb > 0)
})

test('an unknown part gives 404', async () => {
  // 1. Fetch /api/health/nope
  const res = await fetch(`${baseUrl}/api/health/nope`)

  // 2. Check that the status is 404 and the body is { error: 'Unknown part: nope' }
  assert.equal(res.status, 404)
  const body = await res.json()
  assert.deepEqual(body, { error: 'Unknown part: nope' })
})

test('?details=true gives all the parts', async () => {
  // 1. Fetch /api/health?details=true and get the body
  const res = await fetch(`${baseUrl}/api/health?details=true`)
  const body = await res.json()

  // 2. Check that its keys are exactly status, time, uptime, node, memory and system
  // Object.keys(body) gives the keys of an object as an array, in the order they were added.
  assert.deepEqual(Object.keys(body), ['status', 'time', 'uptime', 'node', 'memory', 'system'])
})
