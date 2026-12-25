import vm from 'node:vm'
import fs from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {buildRequest} from '../api/trial.js'
const code=fs.readFileSync('public/game.js','utf8')
for (const mission of [0,1])for(const offline of [true,false]){
 test('Game logic with simulated DOM, case '+mission+(offline?' missing key':' mock Gemini'),async()=>{
   const nodes=new Map(), roles=[]
   const element=()=>({classList:{add(){}},dataset:{},children:[],isConnected:true,play:async()=>{},pause(){},animate(){},scrollIntoView(){},focus(){},replaceChildren(){this.children=[]},append(...x){this.children.push(...x)}})
   const document={addEventListener(){},createElement:element,querySelectorAll:()=>[],querySelector:k=>{if(!nodes.has(k))nodes.set(k,element());return nodes.get(k)}}
   const context=vm.createContext({document,assert,offline,mission,scrollTo(){},clearTimeout(){},setTimeout:fn=>queueMicrotask(fn),AbortSignal,localStorage:{getItem(){},setItem(){}},fetch:async(url,opt)=>{
     const data=JSON.parse(opt.body)
     buildRequest(data)
     roles.push(data.role)
     return offline?Response.json({code:'NO_KEY'},{status:503}):Response.json({model:'mock',text:'Reply from '+data.role})
   }})
   await vm.runInContext(code+`
   ;(async()=>{
     await testGemini({})
     start(mission)
     for(let step=0;step<7;step++){jump(step);inspect()}
     quiz();remember(c.correct)
     $('#qa input').value=mission?'When did Sara arrive?':'Did you see the bag?'
     await ask(-1)
     assert.equal(logs[0][0][2],offline?'Topic match':'Gemini API')
     witness(1);await ask(0)
     for(const x of c.proof)selectProof(x)
     suggest();await challenge({preventDefault(){}})
     assert.equal(dialogue[0].source,offline?'Evidence engine':'Gemini API')
     closing();verdict(c.best)
     assert(main.innerHTML.includes('100/100'))
   })()`,context)
   await new Promise(resolve=>setImmediate(resolve))
   assert.deepEqual(roles,['witness','witness','prosecutor','judge'])
   assert.match(nodes.get('#advice').children[1].textContent,offline?/GEMINI_API_KEY/:/Reply from judge/)
 })
}
