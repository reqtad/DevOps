import assert from 'node:assert/strict'
const native=process.argv.includes('--native')
const port=process.env.PORTAL_TEST_PORT || '3000'
if (!/^\d{1,5}$/.test(port)) throw new Error('Invalid loopback port')
const web=process.argv.includes('--compose-internal')?'http://frontend':'http://127.0.0.1:'+port
const news=native?'http://127.0.0.1:4000/api':web+'/api'
const auth=native?'http://127.0.0.1:5000/api':web+'/auth-api'
async function test(url,method='GET',body,status=200,token){
 const r=await fetch(url,{method,signal:AbortSignal.timeout(10000),headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)})
 assert.equal(r.status,status,url)
 console.log(method,url,status)
 return r.json()
}
assert.ok(process.env.ADMIN_PASSWORD)
for (const route of ['/','/admin','/tin-tuc','/tin-tuc/1']) {
 const response = await fetch(web+route, {signal:AbortSignal.timeout(10000)})
 assert.equal(response.status,200,route)
 assert.match(await response.text(),/id="root"/)
}
for(const base of [news,auth]) assert.equal((await test(base+'/health')).status,'ok')
assert.ok((await test(news+'/pages')).school.name)
const url=news+'/news'
assert.ok(Array.isArray((await test(url)).items))
await test(url,'POST',{},401)
await test(url,'POST',{},401,'invalid')
await test(auth+'/auth/login','POST',{password:process.env.ADMIN_PASSWORD+'x'},401)
const {token}=await test(auth+'/auth/login','POST',{password:process.env.ADMIN_PASSWORD})
assert.ok(token)
await test(url,'POST',{},400,token)
const title='Demo CI '+crypto.randomUUID()
const {id}=await test(url,'POST',{title,content:'Test'},201,token)
const item=url+'/'+id
try {
 assert.equal((await test(item)).title,title)
 await test(item,'PUT',{title:title+' updated'},200,token)
 assert.equal((await test(item)).title,title+' updated')
} finally {
 const saved=await test(item)
 assert.ok(saved.title===title || saved.title===title+' updated','Unexpected record, skip delete')
 await test(item,'DELETE',undefined,200,token)
}
await test(item,'GET',undefined,404)
