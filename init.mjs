import {randomBytes} from 'node:crypto'
import {existsSync, writeFileSync} from 'node:fs'
const secret=randomBytes(32).toString('hex'), password=randomBytes(12).toString('hex')
const files = {
  '.env':'JWT_SECRET='+secret+'\nADMIN_PASSWORD='+password,
  'backend/.env':'PORT=4000\nJWT_SECRET='+secret,
  'auth-service/.env':'PORT=5000\nJWT_SECRET='+secret+'\nADMIN_PASSWORD='+password
}
if (Object.keys(files).some(existsSync)) {
  throw new Error('Đã có tệp .env. Kiểm tra thủ công bộ cấu hình, không ghi đè.')
}
for (const [path, data] of Object.entries(files)) {
  writeFileSync(path, data+'\n', {flag:'wx',mode:0o600})
}
