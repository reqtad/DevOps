import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'

const read = path => parseEnv(readFileSync(path, 'utf8'))
const root = read('.env')
const backend = read('backend/.env')
const auth = read('auth-service/.env')
if (!/^[a-f0-9]{64}$/.test(root.JWT_SECRET ?? '') ||
    !/^[a-f0-9]{24}$/.test(root.ADMIN_PASSWORD ?? '') ||
    backend.JWT_SECRET !== root.JWT_SECRET || auth.JWT_SECRET !== root.JWT_SECRET ||
    auth.ADMIN_PASSWORD !== root.ADMIN_PASSWORD ||
    backend.PORT !== '4000' || auth.PORT !== '5000') {
  throw new Error('Invalid generated service configuration')
}
console.log('Generated service settings match')
