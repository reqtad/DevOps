import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'

const { ADMIN_PASSWORD, COMPOSE_PROJECT_NAME, PORTAL_TEST_PORT = '3000' } = process.env
if (!ADMIN_PASSWORD || !/^ci_\d+_\d+$/.test(COMPOSE_PROJECT_NAME ?? '') ||
    !/^\d{1,5}$/.test(PORTAL_TEST_PORT)) throw new Error('Expected an isolated CI project')
const compose = (...args) => execFileSync('docker', ['compose', ...args], {
  encoding: 'utf8', timeout: 150000, stdio: ['ignore', 'pipe', 'inherit']
}).trim()
const base = 'http://127.0.0.1:' + PORTAL_TEST_PORT
const port = compose('port', 'frontend', '80')
if (port !== '127.0.0.1:' + PORTAL_TEST_PORT) throw new Error('Unexpected port mapping')
async function api(path, method = 'GET', status = 200, body, token) {
  const response = await fetch(base + path, {
    method, signal: AbortSignal.timeout(10000), redirect: 'error',
    headers: { Connection: 'close', 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }) },
    body: JSON.stringify(body)
  })
  if (response.status !== status) throw new Error(method + ' ' + path + ' status ' + response.status)
  return response.json()
}
const before = compose('ps', '-q', 'backend')
if (!before) throw new Error('Missing backend')
const { token } = await api('/auth-api/auth/login', 'POST', 200, { password: ADMIN_PASSWORD })
if (typeof token !== 'string' || token.split('.').length !== 3) throw new Error('Missing JWT')
const title = 'CI persistence ' + randomUUID()
const { id } = await api('/api/news', 'POST', 201, { title, content: 'CI' }, token)
if (!Number.isSafeInteger(id)) throw new Error('Missing news id')
const path = '/api/news/' + id
async function check() {
  // Replacing the proxy can briefly reset a TCP connection. Never retry writes.
  let item
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      item = await api(path)
      break
    } catch (error) {
      if (attempt === 4 || !['ECONNRESET', 'ECONNREFUSED', 'UND_ERR_SOCKET'].includes(error.cause?.code)) throw error
      await new Promise(resolve => setTimeout(resolve, 500))
    }
  }
  if (item.id !== id || item.title !== title) throw new Error('Record mismatch')
}
try {
  await check()
  console.log('Created and verified news id', id)
  compose('up', '-d', '--force-recreate', '--no-build', '--wait', '--wait-timeout', '120')
  const after = compose('ps', '-q', 'backend')
  if (!after || after === before) throw new Error('Backend was not replaced')
  await check()
  console.log('Backend replaced, same id and unique title')
} finally {
  await check()
  await api(path, 'DELETE', 200, undefined, token)
  await api(path, 'GET', 404)
  console.log('Deleted only CI record, GET 404')
}
