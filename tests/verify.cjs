process.chdir(require("path").join(__dirname,"../public"))
const fs=require('fs'),vm=require('vm'),assert=require('assert')
const app=fs.readFileSync('game.js','utf8').split('soundToggle(false);home()')[0]
vm.runInNewContext(app+`
for(id of [0,1]){
 c=cases[id];visited=new Set([0,1]);logs=[[],[]];proof=c.proof;dialogue=[];round=0
 assert.equal(frames[id].length,7)
 for (const f of frames[id]) assert(docs[f[0]]||fs.existsSync((f[0].length===1?f[0]:'img'+f[0])+'.webp'))
 for(let j=0;j<4;j++)assert.equal(c.exhibits[j][0],frames[id][linked[id][j]][6])
 let msgs=id?['31 g','She entered at 21:14','The alarm was late','The sensor and register contradict her entry','The weight was 45 g']:['The guard received a call','badge B-17','Ali left the laptop on the desk and B-17 entered','B-42 entered']
 for(let q of msgs){let a=buildReply(q);assert(a.length);console.log(a);dialogue.push({q,a,proof:[...proof]});round++}
 assert(dialogue.at(-1).a.includes('cannot find'))
}
`,{console,fs,assert,document:{querySelector:()=>null}})
