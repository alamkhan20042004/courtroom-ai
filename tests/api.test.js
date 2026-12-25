import test from 'node:test'
import assert from 'node:assert/strict'
import handler,{buildRequest} from '../api/trial.js'
import vm from 'node:vm'
import fs from 'node:fs'
import records from '../lib/records.js'

const ask={role:'witness',caseId:0,witness:0,question:'Did you see inside the bag?'}
const challenge={role:'prosecutor',caseId:1,files:[0,3],question:'She came in at 21:14.'}
const judge={...challenge,role:'judge',closing:0,history:[{q:challenge.question,a:'What does the sensor say?'}]}
async function call(body,headers={}){
 const res={setHeader(){},status(code){this.code=code;return this},json(data){this.data=data}}
 await handler({body,method:'POST',headers:{'content-type':'application/json',...headers}},res)
 return res
}
test('browser and server use identical case facts',()=>{
 const c=vm.runInNewContext(fs.readFileSync('public/game.js','utf8').split('const $=')[0]+';cases')
 for(const [i,x] of c.entries()){
  const {title,claim,exhibits,proof,best}=x
  const value={title,claim,exhibits,proof,best,closings:x.arguments,witnesses:x.witnesses.map(([name,rows])=>({name,facts:rows.map(a=>a[1])}))}
  assert.deepEqual(JSON.parse(JSON.stringify(value)),records[i])
 }
})
test('witness receives only their testimony',()=>{
 const payload=JSON.stringify(buildRequest(ask))
 assert.match(payload,/Rafi/);assert.doesNotMatch(payload,/Hina|Sara|23:10/)
})
test('defense is data and prosecutor has relevant records',()=>{
 const r=buildRequest(challenge)
 assert.match(r.systemInstruction.parts[0].text,/21:06/)
 assert.doesNotMatch(r.systemInstruction.parts[0].text,/She came in/)
 assert.match(r.contents[0].parts[0].text,/She came in/)
})
test('judge sees player reasoning and closing choice',()=>{
 const r=buildRequest(judge)
 assert.match(r.systemInstruction.parts[0].text,/Not guilty/);assert.match(r.contents[0].parts[0].text,/21:14/)
 assert.match(JSON.stringify(buildRequest({...judge,closing:1})),/Hearing adjourned/)
})
test('missing key and invalid requests are rejected',async()=>{
 delete process.env.GEMINI_API_KEY
 assert.equal((await call(ask)).data.code,'NO_KEY')
 process.env.GEMINI_API_KEY='fixture'
 for(const b of [{...ask,witness:8},{...ask,question:'x'.repeat(201)},{...judge,files:[0,0]},{...ask,role:'other'}])assert.equal((await call(b)).code,400)
 assert.equal((await call(ask,{'sec-fetch-site':'cross-site'})).code,403)
})
test('mock provider for three roles, filtering, quota and error handling',async t=>{
 process.env.GEMINI_API_KEY='fixture'
 let status=200
 t.mock.method(globalThis,'fetch',async (url,options)=>{
  assert.match(url,/gemini-3.1-flash-lite:generateContent$/)
  assert.equal(options.headers['x-goog-api-key'],'fixture')
  assert.ok(!options.body.includes('fixture'))
  return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{thought:true,text:'skip'},{text:'test reply'}]}}]},{status})
 })
 for(const b of [ask,challenge,judge])assert.equal((await call(b)).data.text,'test reply')
 status=429;assert.equal((await call(ask)).data.code,'LIMIT')
 status=403;assert.equal((await call(ask)).data.code,'CHECK_KEY')
})
