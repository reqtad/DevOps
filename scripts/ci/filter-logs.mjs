import { createInterface } from 'node:readline'

// Emit only known service names, HTTP codes and fixed categories.
for await (const line of createInterface({ input: process.stdin })) {
  const service = line.match(/^(frontend|backend|auth-service)-\d+\s+\|/)?.[1]
  if (!service) continue
  const status = line.match(/HTTP\/[\d.]+" ([1-5]\d\d)\b/)?.[1]
  const event = status ? 'HTTP ' + status
    : /error|failed|emerg|exception/i.test(line) ? 'error'
    : /listening|ready/i.test(line) ? 'ready' : 'other'
  console.log(service, event)
}
