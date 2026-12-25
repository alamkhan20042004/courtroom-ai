const cases=[{
 title:'The Last Login',place:'University lab',level:'Easy',accused:'Ali',intro:'A student walks out with a heavy backpack. Ten minutes later, a laptop is missing. The guard says nobody else went in.',
 quiz:'Which badge opened the lab after Ali left?',opts:['A-04','B-17','B-71'],correct:1,
 claim:'Ali was the last person in Lab 04. His backpack must have held the missing laptop.',
 witnesses:[
 ['Rafi · Guard',[
 ['Did you see the laptop in his bag?','I saw a full backpack. I never saw what was inside it.','bag|backpack|inside|steal|stole|chori|carry|carrying'],
 ['Were you watching the door all night?','No. I left the corridor at 20:48 to answer a call and returned at 20:55.','watch|door|call|left|where|kab|time|corridor|night|alone|anyone'],
 ['What did the camera show?','Ali went through the exit at 20:45. The silver laptop was still open on the desk.','camera|desk|cctv|silver|laptop|ali|saw|see']]],
 ['Hina · Technician',[
 ['What does B-17 mean?','B-17 is a shared maintenance badge. It opened the door at 20:52. I cannot identify its holder.','badge|b-?17|key|door|entry|who|kon|kis|went|enter'],
 ['Could the clocks be wrong?','Both systems use the same clock. I checked them that morning.','time|clock|sync|wrong'],
 ['When did you arrive?','The motion alert brought me in at 20:55. The laptop was gone.','arrive|alert|missing|laptop|kab|gone']]]],
 exhibits:[['Backpack photo','A closed, full backpack. Contents unknown.'],['Exit still · 20:45','Ali crosses the exit. The silver laptop remains on the desk.'],['Badge log · 20:52','Maintenance pass B-17 opens Lab 04.'],['Guard’s call · 20:48','Rafi turns away to take a call.']],
 proof:[1,2],arguments:['The guard took a call, so he must be the thief.','Ali had a class that day, so he could not have taken it.','The laptop was still there at Ali’s exit. Another badge opened the door later.'],best:2,
 hint:'Compare what was on the desk at the exit with the next door event.',
 reveal:'At 23:10, the laptop reconnects from the repair room. A work order marked “battery fault” was filed under Lab 40 instead of Lab 04. The maintenance team had moved it. Nobody checked the transposed digits.'
},{
 title:'The Midnight Ruby',place:'East gallery',level:'Hard',accused:'Sara',intro:'An alarm cuts through the museum. The curator stands beside a priceless ruby. Behind the glass, a red stone still glitters.',
 quiz:'What did the display weigh after the sudden drop?',opts:['84 g','53 g','31 g'],correct:2,
 claim:'Sara replaced the ruby with a replica after entering at 21:14. The alarm at 21:18 proves it.',
 witnesses:[
 ['Noor · Guard',[
 ['When did Sara first enter?','At 21:14. I checked her ID at the only entrance. The gallery had been sealed since 21:10.','sara|enter|arrive|time|kab|door|id|entrance'],
 ['Did you see her open the case?','No. She was holding a ledger beside it. I only saw the red stone through the glass.','see|touch|open|case|ruby|\\bred\\b|stone|saw|chori'],
 ['Why did the alarm sound?','I heard it at 21:18. You would have to ask the conservator about its timer.','alarm|why|sound|timer']]],
 ['Zain · Conservator',[
 ['How much does each pendant weigh?','The original weighs 84 g. The exhibition replica weighs 31 g. The sensor excludes the stand.','gram|weight|weigh|replica|original|heavy|pendant|ruby|kitna'],
 ['When did the sensor change?','The only weight change was at 21:06. The reading stayed at 31 g all evening.','when|time|sensor|change|drop|kab|reading'],
 ['Is the alarm immediate?','No. It waits twelve minutes after a sustained weight change. Both clocks were synchronized.','alarm|minute|delay|clock|immediate|sync']]]],
 exhibits:[['Display sensor · 21:06','The only change recorded was from 84 g to 31 g.'],['Alarm record · 21:18','The siren sounded four minutes after Sara arrived.'],['Gallery photograph','Sara stands near a red pendant and holds a ledger.'],['Entry register · 21:14','Sara’s first entry was eight minutes after the weight changed.']],
 proof:[0,3],arguments:['The weight matched the replica before Sara entered. The delayed alarm explains the apparent timing.','A red stone is visible, so it must be the original.','The guard knows the door code, so the guard made the swap.'],best:0,
 hint:'Separate the time of the weight change from the time the siren sounded. Then check Sara’s first entry.',
 reveal:'The ledger lists a rehearsal at 21:06. A conservator placed the replica on display for a lighting test. The original never left the museum vault. Someone forgot to disable the delayed alarm.'
}]
const $=s=>document.querySelector(s),main=$('main'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const icon=(d,fill='none')=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="'+fill+'" aria-hidden="true"><path d="'+d+'"/></svg>'
const play=icon('M6 4L20 12 6 20Z','currentColor'),pin=icon('M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')
let id,c,muted=false,visited,proof,answer,memory,active,logs,epoch=0,won=[false,false],started=false
try{won=JSON.parse(localStorage.getItem('court-closed'))||won}catch{}
function help(){$('dialog').showModal()}
function soundToggle(change=true){if(change)muted=!muted;$('#sound').innerHTML=icon('M3 9h4l5-4v14l-5-4H3Z '+(muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14'))+'<span class="hide">Sound '+(muted?'off':'on')+'</span>';$('#score').muted=muted;if(change&&!muted&&started)$('#score').play().catch(()=>{})}
function draw(html){clearTimeout(cut);epoch++;main.innerHTML=html;scrollTo(0,0)}
function home(){
 if(started&&confirm('Leave this trial? Only solved cases are saved.')===false)return
 started=false;$("#score").pause();track=-1;clearTimeout(cut)
 draw('<div class="hero"><div class="micro">Night docket</div><h1>Choose your case</h1><p>Inspect the photographs. Challenge the prosecution. Defend your client.</p><div class="connection"><button class="outline" onclick="testGemini(this)">Test Gemini</button><span id="testResult" role="status">Checks a sample witness question.</span></div><div class="muted">Free text and case details go to Google Gemini. Use fictional information only.</div></div><div class="grid">'+cases.map((x,i)=>'<article><div class="cover"><img src="'+i+'.webp" alt="'+(i?'Curator beside a ruby necklace under an alarm light':'Student leaving a computer lab at night')+'"><small class="badge">Mission 0'+(i+1)+'</small></div><div class="body"><h2>'+x.title+'</h2><p>'+x.intro+'</p><div class="flex spread bottom"><div class="flex meta">'+pin+x.place+'<b>·</b>'+(won[i]?'<span class="closed">Solved</span>':x.level)+'</div><button class="primary" onclick="start('+i+')">'+play+(won[i]?'Play again':'Start mission')+'</button></div></div></article>').join('')+'</div>')}
const frames=[
[
 ['0-0','20:44','The last student','The corridor camera catches Ali at the door.',34,69,'Backpack photo','The zipper is closed. Can anyone see what he is carrying?'],
 ['0','20:45','A final look','Ali turns back as he crosses the threshold. Look to the left.',16,68,'Exit still · 20:45','The silver laptop is still open on the desk as Ali leaves.'],
 ['0-1','20:48','A call in the corridor','Rafi is supposed to watch the entrance. Where is he looking?',73,32,'Guard’s call · 20:48','The guard turns to take a call. He has no view of the lab door.'],
 ['0-2','20:52','The green light','A second person reaches the reader. The camera misses their face.',65,47,'Badge log · 20:52','The reader accepts B-17, a shared maintenance badge. The card does not identify the holder.'],
 ['pass','20:52','Two passes','Check the reader history against what Rafi told the police.',52,62,'Door audit','A-04 left before B-17 entered. The reader and the camera share a clock.'],
 ['0-3','20:55','The empty desk','Hina responds to a motion alert. Something is dangling from the desk.',50,74,'Loose cable','The charger is still here, but the laptop has gone.'],
 ['work','23:10','A crossed wire','Two rooms have almost identical numbers. The court has requested the original paperwork.',55,55,'Service queue','A repair request was filed for Lab 40. This is Lab 04. The request alone cannot prove who moved the laptop.']
],[
 ['1-0','21:00','The original','The curator’s inventory photograph captures the pendant before the gallery closes.',53,61,'Original pendant','The museum inventory lists the original pendant at 84 g. The replica weighs 31 g.'],
 ['1-1','21:06','A gloved hand','The camera inside the case takes one photograph. The owner of the glove is out of frame.',65,34,'Inside the display','Someone lifts the pendant. No face or identifying mark is visible.'],
 ['scale','21:06','The silent switch','The sensor beneath the velvet stand records a single change tonight.',69,60,'Display sensor · 21:06','The load falls from 84 g to 31 g and stays there. The alarm is set to wait 12 minutes.'],
 ['1-2','21:14','The only entrance','The guard checks a visitor’s identification. Compare the time with the sensor.',63,61,'Entry register · 21:14','Sara’s first entry was at 21:14. She carries her ledger.'],
 ['entry','21:14','The night register','The door was sealed. Only one visitor entered after 21:10.',47,60,'First entry','The seal was intact until Noor admitted Sara at 21:14.'],
 ['1','21:18','A perfect likeness','A red stone still hangs in the case. Sara holds her ledger.',22,57,'Gallery photograph','The pendant looks red. A photograph cannot tell the real ruby from a replica.'],
 ['1-3','21:18','The alarm sounds','The gallery erupts in red. Was the alarm triggered just now?',30,42,'Alarm record · 21:18','The alarm sounds twelve minutes after the sensor changed and four minutes after Sara arrived.']
]]
const linked=[[0,1,3,2],[2,6,5,3]]
const docs={
 pass:['04  /  DOOR CONTROL','TIME              BADGE              EVENT','20:45              A-04                EXIT','20:52              B-17                ENTRY','B-17   ·   MAINTENANCE POOL'],
 work:['SERVICE  /  PENDING','BATTERY FAULT       #4102','LOCATION           LAB 40','DEVICE             LAPTOP','ASSIGNED   ·   NIGHT SHIFT'],
 scale:['07  /  DISPLAY SENSOR','21:00              84 g             STABLE','21:06              31 g             CHANGE','21:18              31 g             ALARM','ALARM DELAY   ·   12 MIN'],
 entry:['EAST  /  ACCESS RECORD','21:10        GALLERY SEALED','21:14        SARA     FIRST ENTRY','21:18        ALARM LOGGED','VERIFIED BY   ·   NOOR']
}
const btn=(label,act,cl='outline')=>'<button class="'+cl+'" onclick="'+act+'">'+label+'</button>'
let maxSeen=0,track=-1,frame=0,found=new Set(),cut,dialogue=[],busy=false,round=0,selected=null
function music(n){
 let a=$('#score');if(n!==track){a.src='score'+n+'.mp3';track=n}
 a.volume=n===2?.24:.36;a.muted=muted;a.play().catch(()=>{})
}
function start(i){
 id=i;c=cases[id];maxSeen=0;frame=0;found=new Set();visited=new Set();proof=[];memory=-1;active=0;logs=[[],[]];started=true;dialogue=[];round=0;busy=false;selected=null;scene()
}
function photo(i,hot=false){
 let [src,t,title,desc,x,y,clue,info]=frames[id][i]
 let pic=docs[src]?'<div class="monitor">'+docs[src].map((v,k)=>'<div class="l'+k+'">'+v+'</div>').join('')+'</div>':'<img src="'+(src.length===1?src:'img'+src)+'.webp" alt="'+esc(desc)+'">'
 return '<div class="photo">'+pic+'<b class="stamp">'+t+' &nbsp; / &nbsp; '+(id?'EAST GALLERY':'LAB 04')+'</b>'+(hot?'<button class="spot '+(found.has(i)?'checked':'')+'" style="left:'+x+'%;top:'+y+'%" aria-label="Inspect clue" onclick="inspect()">'+(found.has(i)?'✓':'+')+'</button>':'')+'</div>'
}
function scene(){
 busy=false;music(id);clearTimeout(cut)
 let row=frames[id][frame]
 draw('<div class="flex spread headrow"><div><small>Mission 0'+(id+1)+' · Scene '+(frame+1)+' / 7</small><h2>'+c.title+'</h2></div>'+btn('Cases','home()')+'</div><div class="scenegrid"><div>'+photo(frame,true)+'<div class="filmstrip">'+frames[id].map((f,i)=>'<button aria-label="Scene '+(i+1)+'" class="'+(frame===i?'on':'')+'" onclick="jump('+i+')" '+(i>furthest()?'disabled':'')+'>'+(i<=furthest()?photo(i):'<span>'+ (i+1)+'</span>')+'</button>').join('')+'</div></div><div class="panel story"><small id="found"></small><h2>'+row[2]+'</h2><p>'+row[3]+'</p><div id="discover" aria-live="polite"></div><div class="flex spread navrow">'+(frame?btn('Back','jump(frame-1)'):btn('Cases','home()'))+btn(memory>=0?'Return to court':frame===6?'Review clues':'Next',memory>=0?'court()':frame===6?'quiz()':'jump(frame+1)','primary')+'</div></div></div>')
 explain()
}
function furthest(){return memory>=0?6:maxSeen}
function jump(i){maxSeen=Math.max(i,maxSeen);frame=i;scene()}
function inspect(){found.add(frame);$('.spot').classList.add('checked');$('.spot').textContent='✓';explain()}
function explain(){let f=frames[id][frame];$('#found').textContent=found.size+' / 7 clues inspected';$('#discover').innerHTML=found.has(frame)?'<div class="finding"><small>Case notes</small><h3>'+f[6]+'</h3><p>'+f[7]+'</p></div>':btn('Inspect the marker','inspect()')}
function quiz(){draw('<div class="result panel"><small>Observation check · '+found.size+' clues inspected</small><h2>'+c.quiz+'</h2>'+c.opts.map((o,i)=>btn(o,'remember('+i+')','choice')).join('')+'<br>'+btn('Back to scenes','scene()')+'</div>')}
function remember(i){memory=i;court()}
function enlarge(i){let d=$('#zoom'),f=frames[id][i];d.innerHTML=photo(i)+'<h3>'+f[6]+'</h3><p>'+f[7]+'</p>'+btn('Close','document.querySelector("#zoom").close()'.replaceAll('"',"'"));d.showModal()}
const roles=['Court in session','You · Defense lawyer','Prosecutor · Nadia Khan','Judge · Justice Rahman']
function focusShot(i,text,tag=''){
 let a=$('#bench');if(!a)return
 a.dataset.shot=i
 $('#speaker').textContent=tag||roles[i];$('#speech').textContent=text
 $('#speech').animate([{opacity:.1,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300})
}
function stage(){
 return '<div id="bench" data-shot="0"><div class="room">'+roles.map((n,i)=>'<img class="role r'+i+'" src="img2-'+i+'.webp" alt="'+n+'">').join('')+'</div><div class="dust"></div><div class="ray"></div><div class="talk"><small id="speaker"></small><div id="speech"></div></div></div>'
}
function court(){
 music(2);clearTimeout(cut);busy=false
 draw('<div class="flex spread casehead"><div><small>Defense counsel · '+c.accused+'</small><h2>'+c.title+'</h2></div><div class="flex">'+btn('Review scenes','jump(0)')+btn('Cases','home()')+'</div></div><div class="courtgrid"><div>'+stage()+'<div class="cast">'+roles.map((n,i)=>btn(['Court','You','Prosecutor','Judge'][i],'look('+i+')')).join('')+'</div><div class="panel debate"><small>Challenge the prosecutor</small><p id="mode2" class="muted"></p><form id="challenge"><textarea maxlength="420" required placeholder="Explain what your evidence shows…" aria-label="Your defense"></textarea><div class="flex spread">'+btn('Use exhibit','suggest()')+'<button class="primary">Make argument</button></div></form><details><summary>Trial transcript</summary><div id="history"></div></details></div></div><div><div class="panel notebook"><div class="flex spread">'+btn('Witnesses','tab(0)')+btn('Evidence','tab(1)')+'</div><div id="cross"><small id="wcount"></small><div id="wit"></div></div><div id="evidence" hidden><small id="ecount"></small><p>Select two exhibits. Click a thumbnail to inspect the source.</p><div id="ev"></div></div><p role="status" id="note" class="notice"></p><div class="flex spread"><span class="muted" id="progress"></span>'+btn('Closing argument','closing()','primary')+'</div></div></div></div>')
 witness(active);evidence();tab(proof.length?1:0);historyLog();$('#challenge').onsubmit=challenge
 $('#mode2').textContent='Gemini API · Use fictional facts only. Responses are labeled by source.'
 focusShot(0,(memory===c.correct?'Correct observation. ':'Observation corrected. ')+(id?'The reading fell to 31 g.':'B-17 opened the door.')+' The prosecution may begin.')
 cut=setTimeout(()=>look(2),2700)
}
function look(i){clearTimeout(cut);focusShot(i,[c.title+' · Defense of '+c.accused,dialogue.at(-1)?.q||'I will test the timeline and the witness accounts.',dialogue.at(-1)?.a||c.claim,'Question both witnesses, file two exhibits and make your argument.'][i])}
function tab(i){$('#cross').hidden=!!i;$('#evidence').hidden=!i;document.querySelectorAll('.notebook>.flex:first-child button').forEach((b,k)=>b.classList.toggle('on',k===i));$('#note').textContent=''}
function progress(){if($('#progress'))$('#progress').textContent=visited.size+'/2 witnesses · '+proof.length+'/2 exhibits'}
function historyLog(){$('#history').innerHTML=dialogue.map(x=>'<p><b>You</b> &nbsp;'+esc(x.q)+'</p><p><b>Nadia · '+x.source+'</b> &nbsp;'+esc(x.a)+'</p>').join('')||'<p>'+c.claim+'</p>'}
function evidence(){
 $('#ecount').textContent=proof.length+' of 2 exhibits selected';progress()
 $('#ev').innerHTML=c.exhibits.map(([k,v],i)=>'<div class="ex"><button aria-label="Inspect exhibit '+(i+1)+'" onclick="enlarge('+linked[id][i]+')">'+photo(linked[id][i])+'</button><button aria-pressed="'+proof.includes(i)+'" class="choice '+(proof.includes(i)?'on':'')+'" onclick="selectProof('+i+')"><span><strong>'+(proof.includes(i)?'✓ ':'')+k+'</strong><br>'+v+'</span></button></div>').join('')
}
function selectProof(i){if(busy)return;
 $('#note').textContent='';if(proof.includes(i))proof=proof.filter(x=>x!==i);else if(proof.length<2)proof.push(i);else{$('#note').textContent='Deselect an exhibit before adding a third.';return}
 evidence();if(!busy){clearTimeout(cut);focusShot(1,proof.includes(i)?'I submit the '+c.exhibits[i][0]+'. '+c.exhibits[i][1]:'I withdraw the '+c.exhibits[i][0]+'.')}
}
const tactics=[[
 [/bag|zip|backpack|contents|heavy/i,'a closed bag tells us nothing about its contents','what was still on the desk when Ali left?',1],
 [/b[- ]?17|badge|maintenance|20:52|pass|card/i,'a badge records access, not the identity of its holder','can you place the laptop inside the room after Ali crossed the exit?',1],
 [/20:45|desk|exit|laptop|computer|silver|leav|left|nikal/i,'an exit photograph only establishes one instant','what independent record shows later access?',2],
 [/guard|rafi|call|watch|phone|20:48/i,'a distracted guard creates a gap but does not establish who entered','which badge was accepted during that gap?',2]
],[
 [/alarm|siren|delay|12 min|twelve|21:18/i,'a siren tells us when staff were alerted','when did the load on the display actually change?',0],
 [/weight|weigh|sensor|31|84|change|replica|21:06/i,'a weight change fixes the event, but not who was there','what does the entrance register say about Sara?',3],
 [/entr|arriv|register|noor|21:14|door|guard|aayi/i,'an entry time only places Sara in the gallery','what proves the pendant changed before she arrived?',0],
 [/\bred\b|photo|ledger|glass|stone|ruby/i,'two stones can look alike under glass','which measurement separates the replica from the original?',0]
]]
function buildReply(q){
 const core=rebut(q)
 const prev=dialogue.at(-1)
 if(!prev)return core
 let earlier=prev.proof||[]
 const plus=proof.filter(i=>!earlier.includes(i))
 const dropped=earlier.filter(i=>!proof.includes(i))
 const topic=tactics[id].findIndex(t=>t[0].test(q))
 const old=tactics[id].findIndex(t=>t[0].test(prev.q))
 const subjects=id?['the alarm','the pendant weight','Sara’s arrival','the photograph']:['the backpack','the maintenance badge','the exit photograph','the guard’s call']
 if(core.startsWith('You mentioned'))return core
 const intro=plus.length?'You added '+plus.map(i=>c.exhibits[i][0]).join(' and ')+'. ':dropped.length?'You withdrew the '+c.exhibits[dropped[0]][0]+'. ':old>=0&&topic>=0&&old!==topic?'Let’s move from '+subjects[old]+' to '+subjects[topic]+'. ':''
 if((prev.a.endsWith(core)||prev.q.toLowerCase()===q.toLowerCase())&&!intro){
  const unasked=c.witnesses.flatMap((w,k)=>w[1].filter(row=>!logs[k].some(l=>l[1]===row[1])).map(row=>[w[0].split(' · ')[0],row[0]]))
  const next=unasked[round%unasked.length]
  return next?'That point is already on record. Ask '+next[0]+' this: “'+next[1]+'”':'We have heard both witnesses. Which two exhibits best support your timeline?'
 }
 return intro+core
}
function suggest(){
 if(!proof.length){tab(1);$('#note').textContent='First select the evidence you want to discuss.';return}
 const box=$('#challenge textarea');box.value=proof.map(i=>c.exhibits[i][1]).join(' ');box.focus()
}
function rebut(q){
 const disputed=q.match(/\b(?:[012]\d:[0-5]\d|[AB]-\d{2}|\d+\s?(?:grams?|g))\b/gi)||[]
 const file=frames[id].flat().join(' ').toLowerCase().replaceAll('grams','g').replaceAll(' ','')
 const error=disputed.find(x=>!file.includes(x.toLowerCase().replace(/grams?/,'g').replaceAll(' ','')))
 if(error)return 'You mentioned '+error+'. I cannot find that detail in the record. Which photograph or log supports it?'
 const rules=tactics[id],hits=rules.filter(x=>x[0].test(q)),missing=c.proof.filter(i=>!proof.includes(i))
 const r=hits[round%Math.max(1,hits.length)]
 let t=visited.size<2?c.witnesses[visited.has(0)?1:0][0].split(' · ')[0]:''
 if(/must be|is the thief|guilty of|chor hai|definitely stole/i.test(q))return 'Objection. You have named a culprit. Which witness actually identified that person?'
 if(!r)return (round%2?'Counsel, connect that claim to the record. ':'What fact supports that? ')+(proof.length?'Explain how the '+c.exhibits[proof.at(-1)][0]+' changes the timeline.':'Which exhibit challenges my claim about '+c.accused+'?')
 let head=['Counsel, ','I still maintain that ','My objection is that '][round%3]+r[1]+'. '
 if(!proof.includes(r[3]))return head+['Tell the court, ','One question remains: ','So, '][round%3]+r[2]
 if(missing.length)return head+'You filed the '+c.exhibits[r[3]][0]+'. Can you also produce the '+c.exhibits[missing[0]][0]+'?'
 if(t)return head+'I want '+t+' questioned before we accept your account.'
 const both=id?rules[1][0].test(q)&&rules[2][0].test(q):rules[1][0].test(q)&&rules[2][0].test(q)
 if(both)return (id?['The eight-minute gap undermines my timing. What supports the claim of a delayed alarm?','The sensor precedes admission. I concede the alarm alone cannot establish the time of the exchange.']:['The badge and the photograph weaken my claim. Can you show that both clocks agreed?','I concede that someone else had access. But do not assume the pass identifies a specific person.'])[round%2]
 const follow=id?[
 'Why did the alarm sound after Sara arrived if the sensor changed before her entry?',
 'Which witness can confirm that 31 g matches the replica?',
 'Could Sara have entered earlier? Tell me what the seal and the guard establish.',
 'Can you support your conclusion with a sensor reading rather than a photograph?'
 ]:[
 'Did Rafi ever identify a laptop inside the bag?',
 'Who else could use the pass? What did the technician say?',
 'How do you know that the exit camera and the reader agree on time?',
 'Do the door records show an entry while the guard was on the phone?'
 ]
 return head+follow[rules.indexOf(r)]
}
const errors={
 NO_KEY:'Set GEMINI_API_KEY in Vercel and redeploy.',
 LIMIT:'Request limit or Gemini quota reached. Try again later.',
 CHECK_KEY:'Check the API key, its permissions and project in Google AI Studio.',
 MODEL:'Model unavailable for this project.',
 INCOMPLETE:'No complete model answer was returned.',
 INVALID:'The trial record was invalid. Start a fresh hearing.',
 ROUTE:'API unavailable. Check the Vercel deployment and api folder.',
 UPSTREAM:'Gemini did not respond. Check connectivity or try again.'
}
async function gemini(role,extra={}){
 const record=role==='witness'?{}:{
  files:proof.slice(),history:dialogue.slice(-4).map(({q,a})=>({q,a})),
  heard:logs.flatMap(group=>group.slice(0,3).map(row=>row[1]))
 }
 try{
  const r=await fetch('/api/trial',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({caseId:id,role,...record,...extra}),signal:AbortSignal.timeout(23000)})
  if(!r.headers.get('content-type')?.includes('application/json'))return {error:errors.ROUTE}
  const data=await r.json()
  if(!r.ok||!data.text)return {error:errors[data.code]||errors.UPSTREAM}
  return {text:data.text,model:data.model}
 }catch{return {error:errors.UPSTREAM}}
}
async function testGemini(button){
 const label=$('#testResult')
 button.disabled=true;label.textContent='Asking Rafi about the backpack…'
 const r=await gemini('witness',{caseId:0,witness:0,question:'Did you see what was inside the backpack?'})
 label.textContent=r.text?'Gemini API connected · '+r.model+' · Rafi: '+r.text:r.error
 button.disabled=false
}
async function feedback(i){
 const box=$('#advice')
 box.textContent='The judge is reviewing your defense…'
 const r=await gemini('judge',{closing:i})
 if(!box.isConnected)return
 box.replaceChildren()
 const title=document.createElement('small'),copy=document.createElement('p')
 title.textContent=r.text?'Gemini API · Personal feedback':'AI feedback unavailable'
 copy.textContent=r.text||r.error+' Your game score is still valid.'
 box.append(title,copy)
 if(!r.text){
   const retry=document.createElement('button');retry.className='outline';retry.textContent='Retry feedback'
   retry.onclick=()=>feedback(i);box.append(retry)
 }
}
async function challenge(e){
 e.preventDefault();if(busy)return
 let q=$('#challenge textarea').value.trim()
 if(q.length<4){$('#mode2').textContent='Write an argument or use your selected exhibits.';return}
 let token=epoch;busy=true;clearTimeout(cut)
 const b=$('#challenge .primary');b.disabled=true;focusShot(1,q);$('#bench').scrollIntoView({block:'center',behavior:'smooth'})
 $('#mode2').textContent='Nadia is reviewing your argument…'
 const [result]=await Promise.all([gemini('prosecutor',{question:q}),new Promise(resolve=>setTimeout(resolve,1300))])
 if(token!==epoch)return
 const source=result.text?'Gemini API':'Evidence engine',response=result.text||buildReply(q)
 dialogue.push({q,a:response,source,proof:[...proof]});round++;historyLog();busy=false;b.disabled=false
 $('#mode2').textContent=source+' · Round '+round+' · '+(result.error||'Open the transcript to review.')
 $('#challenge textarea').value='';focusShot(2,response);$('#bench').scrollIntoView({block:'nearest',behavior:'smooth'})
}
function witness(i){
 active=i;const w=c.witnesses[i];progress()
 $('#wcount').textContent=visited.size+' of 2 witnesses questioned'
 $('#wit').innerHTML='<div class="flex witness">'+c.witnesses.map((x,j)=>btn(x[0]+(visited.has(j)?' ✓':''),'witness('+j+')',j===i?'outline on':'outline')).join('')+'</div><div id="log">'+logs[i].slice(0,1).map(a=>'<div class="answer"><small>'+esc(w[0])+' · '+a[2]+'</small><div>'+esc(a[1])+'</div></div>').join('')+'</div>'+w[1].map((a,j)=>btn(a[0],'ask('+j+')','choice')).join('')+'<form id="qa"><input maxlength="200" required aria-label="Your question" placeholder="Ask your own question…"><button class="outline">Ask</button></form><div class="muted" role="status" id="mode">'+'Type a question for Gemini. Suggested questions use case notes.'+'</div>'+ (logs[i].length>1?'<details><summary>Earlier testimony</summary>'+logs[i].slice(1).map(x=>'<p>'+esc(x[0])+'<br>'+esc(x[1])+'</p>').join('')+'</details>':'')
 $('#qa').onsubmit=e=>{e.preventDefault();ask(-1)}
}
async function ask(j){
 if(busy)return
 const token=epoch,who=active,w=c.witnesses[who][1],q=j<0?$('#qa input').value.trim():w[j][0]
 if(!q)return
 busy=true;clearTimeout(cut);focusShot(1,q)
 let source='Case file',a=w[j]?.[1]
 if(j<0){
 $('#mode').textContent='Considering the question…'
 const r=await gemini('witness',{question:q,witness:who})
 if(token!==epoch)return
 busy=false
 if(r.text){source='Gemini API';a=r.text}
 else{source='Topic match';a=w.find(x=>new RegExp(x[2],'i').test(q))?.[1]}
 if(!a){$('#mode').textContent=r.error+' No scripted match. Choose a suggested question.';return}
 visited.add(who);logs[who].unshift([q,a,source]);witness(who)
 if(r.error)$('#mode').textContent='Local testimony · '+r.error
 }else{
 busy=false;visited.add(who);logs[who].unshift([q,a,source]);witness(who)
 }
 cut=setTimeout(()=>focusShot(0,a,c.witnesses[who][0]),930)
}
function closing(){
 if(busy)return
 if(visited.size<2||proof.length!==2){tab(visited.size<2?0:1);$('#note').textContent=visited.size<2?'Question both witnesses before closing.':'Choose two exhibits before closing.';return}
 if(!round){if(!$('#challenge textarea').value.trim())suggest();$('#mode2').textContent='Make an argument first. Edit the suggested text or submit it below.';return}
 clearTimeout(cut)
 draw('<div class="result"><small>Closing argument · '+c.title+'</small><h2 style="margin:15px 0">What will you tell the judge?</h2>'+stage()+'<p>Filed · '+proof.map(i=>c.exhibits[i][0]).join(' / ')+'</p>'+c.arguments.map((x,i)=>btn(x,'verdict('+i+')','choice')).join('')+'<br>'+btn('Back to court','court()')+'</div>');focusShot(2,dialogue.at(-1).a)
}
function verdict(i){
 answer=i
 let right=proof.filter(x=>c.proof.includes(x)).length,win=right===2&&i===c.best,score=20+right*20+(i===c.best?30:0)+(memory===c.correct?10:0)
 if(win){started=false;won[id]=true;try{localStorage.setItem('court-closed',JSON.stringify(won))}catch{}}
 draw('<div class="result"><small>'+c.title+' · Defense score '+score+'/100</small>'+stage()+'<h1>'+(win?'Not guilty':'Hearing adjourned')+'</h1><p>'+(win?'The prosecution’s timeline does not hold. '+c.arguments[c.best]:c.hint)+'</p><div class="panel" id="advice" role="status"></div><div class="panel"><h3>Game scoring · Rules</h3><p>Witnesses 20/20 · Evidence '+right*20+'/40 · Reasoning '+(i===c.best?30:0)+'/30 · Observation '+(memory===c.correct?10:0)+'/10</p>'+(right<2?'One or more exhibits do not directly challenge the timeline. ':'Both exhibits support the defense. ')+(i!==c.best?'Avoid assumptions about who is responsible.':'Your argument sticks to the record.')+'</div>'+(win?'<div class="panel reveal"><small>Sealed epilogue · Unlocked</small><p>'+c.reveal+'</p></div>':'')+'<br><div class="flex actions">'+btn(win?'Choose case':'Revise defense',win?'home()':'court()','primary')+btn('Restart mission','start('+id+')')+'</div></div>');feedback(i);focusShot(3,win?'The prosecution has not proved its case. '+c.accused+' is free to go.':c.hint)}
soundToggle(false);home()
document.addEventListener('visibilitychange',()=>{if(document.hidden)$('#score').pause();else if(started||$('.result'))$('#score').play().catch(()=>{})})
