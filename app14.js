/* Réparations 2 : couleur d'accent, tuiles, objectifs, et nouvelle page Notes / Tâches avec libellés */
const st1=document.createElement('style');st1.textContent=`:root{--ac:var(--accent,#FFB000)}.chips{display:flex;flex-wrap:wrap;gap:8px}.chk{width:24px;height:24px;min-height:0;padding:0;border-radius:7px;background:transparent;border:2px solid #3A5887;color:#071122;font-size:15px;flex:none}.task-row.done .chk,.nt-row.done .chk{background:#FFB000;border-color:#FFB000}.task-row{display:flex;align-items:center;gap:8px;padding:4px 0}.task-row.sub{margin-left:30px}.tt{flex:1;word-break:break-word}.task-row.done .tt{text-decoration:line-through;color:#8E9DB5}.ico{background:none;border:0;color:#AEBBD0;font-size:20px;padding:0 6px;min-height:0}.ico.on{color:#FFB000}
.seg{display:flex;background:#0C1629;border-radius:14px;padding:4px;margin:12px 0}.seg button{flex:1;background:transparent;border:0;color:#8E9DB5;font-weight:700;padding:10px;border-radius:10px}.seg button.active{background:#FFB000;color:#071122}
.chip{background:#12203A;border:1px solid #1B3158;color:#fff;border-radius:999px;padding:6px 12px;font-size:13px}.chip.on{background:#FFB000;color:#071122;border-color:#FFB000}.chip.add{background:transparent;color:#8E9DB5;border-style:dashed}.chip.sm{font-size:11px;padding:3px 8px}.chips.sm{margin-top:8px}#lblBar{margin:6px 0 12px}
.kcols{column-count:2;column-gap:10px}.kn{break-inside:avoid;background:#0C1629;border:1px solid #1B3158;border-radius:16px;padding:12px;margin:0 0 10px}.kn.pin{border-color:#FFB000}.kn p{margin:6px 0;color:#C9D3E2;font-size:14px;display:-webkit-box;-webkit-line-clamp:8;-webkit-box-orient:vertical;overflow:hidden}.kn-act{display:flex;flex-wrap:wrap;gap:2px;margin-top:6px}.kn-act .ico{font-size:12px;color:#8E9DB5;padding:4px 6px}
#lblSel{position:fixed;inset:0;z-index:98;background:rgba(5,11,22,.95);display:flex;align-items:center;justify-content:center;padding:24px}#lblSel.hidden{display:none}#lblSel .onb-card{width:100%;max-width:420px;text-align:center}
.hm-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #14264A}.hm-row:last-child{border-bottom:0}.hm-row span{flex:1}.danger.sm{padding:6px 10px;font-size:12px}`;document.head.appendChild(st1);
/* objectifs : plus de croix dans le tableau, suppression tout en bas */
E('habitsPage').insertAdjacentHTML('beforeend','<div class="card" id="habManage"></div>');
function fixHabits(){E('habTable').querySelectorAll('.hn button').forEach(b=>b.remove());E('habManage').innerHTML=habits.length?'<b>Gérer mes objectifs</b>'+habits.map(h=>`<div class="hm-row"><span>${escapeHTML(h.name)}</span><button class="danger sm" onclick="habDel(${h.id})">Retirer</button></div>`).join(''):'';E('habManage').classList.toggle('hidden',!habits.length)}
{const rh=renderHabits;renderHabits=function(){rh();fixHabits()}}
/* accueil : la tuile Notes revient (titre différent pour ne pas être effacée par le nettoyage de l'accueil) */
if(![...E('home').querySelectorAll('.home-grid .home-tile strong')].some(s=>/^Notes/.test(s.textContent))){Object.assign(IC,{note:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>'});const g=E('home').querySelector('.home-grid');g.insertAdjacentHTML('beforeend','<button class="home-tile" onclick="showPage(\'notesPage\')"><span class="tile-icon" data-ic="note"></span><strong>Notes et tâches</strong><span>Mes notes, mes tâches</span></button>');g.lastElementChild.querySelector('.tile-icon').innerHTML=ic('note',28)}
/* Notes façon Keep : espace Notes + espace Tâches + libellés */
let kNotes=readStore('athleteNotes',[]),kLbls=readStore('athleteLabels',[]),kCur=0,kEdit=null,kSel=[],kNew=[],kMng=false;
const kSave=()=>{put('athleteNotes',kNotes);put('athleteLabels',kLbls);put('athleteTasks',tasks)};
(function(){const P=E('notesPage'),tabs=E('noteTabs'),lab=E('noteLabel'),add=E('taskText').closest('.card'),list=E('taskList');
P.innerHTML='<button class="back" onclick="showPage(\'home\')">← Accueil</button><h2>Notes et tâches</h2><div class="seg"><button id="ksN" class="active" onclick="kSeg(\'notes\')">Notes</button><button id="ksT" onclick="kSeg(\'tasks\')">Tâches</button></div><div id="lblBar" class="chips"></div><div id="kNotesBox"><div class="card"><input id="ntTitle" placeholder="Titre (facultatif)"><textarea id="ntText" rows="4" placeholder="Écris ta note…"></textarea><div class="chips" id="ntLbls"></div><button class="primary full" id="ntSaveB" onclick="kNoteSave()">Ajouter la note</button><button class="secondary full hidden" id="ntCancel" onclick="kNoteCancel()">Annuler la modification</button></div><div id="ntList"></div></div><div id="kTasksBox" class="hidden"></div>';
E('kTasksBox').append(tabs,lab,add,list);E('taskRec').insertAdjacentHTML('afterend','<div class="chips" id="tkLbls" style="margin:8px 0"></div>')})();
const lnm=id=>{let l=kLbls.find(x=>x.id===id);return l?`<span class="chip sm">${escapeHTML(l.name)}</span>`:''};
const chipsOf=(sel,fn)=>kLbls.length?kLbls.map(l=>`<button class="chip ${sel.includes(l.id)?'on':''}" onclick="${fn}(${l.id})">${escapeHTML(l.name)}</button>`).join(''):'<span class="small">Crée un libellé avec « + Libellé » ci-dessus.</span>';
function kSeg(t){E('ksN').classList.toggle('active',t==='notes');E('ksT').classList.toggle('active',t==='tasks');E('kNotesBox').classList.toggle('hidden',t!=='notes');E('kTasksBox').classList.toggle('hidden',t!=='tasks')}
function kBar(){E('lblBar').innerHTML='<button class="chip '+(!kCur?'on':'')+'" onclick="kLblSet(0)">Tous</button>'+kLbls.map(l=>`<button class="chip ${kCur===l.id?'on':''}" onclick="${kMng?'kLblDel('+l.id+')':'kLblSet('+l.id+')'}">${escapeHTML(l.name)}${kMng?' ×':''}</button>`).join('')+'<button class="chip add" onclick="kLblNew()">+ Libellé</button>'+(kLbls.length?'<button class="chip add" onclick="kMng=!kMng;kBar()">'+(kMng?'Terminer':'Gérer')+'</button>':'')}
function kLblSet(id){kCur=id;kAll()}
function kLblNew(){let n=prompt('Nom du libellé :');if(n&&n.trim()){kLbls.push({id:Date.now(),name:n.trim()});kSave();kAll()}}
function kLblDel(id){if(!confirm('Supprimer ce libellé ? Les notes et tâches ne sont pas supprimées.'))return;kLbls=kLbls.filter(l=>l.id!==id);kNotes.forEach(n=>n.labels=(n.labels||[]).filter(x=>x!==id));tasks.forEach(t=>{if(t.labels)t.labels=t.labels.filter(x=>x!==id)});if(kCur===id)kCur=0;kSel=kSel.filter(x=>x!==id);kNew=kNew.filter(x=>x!==id);kSave();kAll()}
function kNoteTog(id){kSel=kSel.includes(id)?kSel.filter(x=>x!==id):kSel.concat(id);E('ntLbls').innerHTML=chipsOf(kSel,'kNoteTog')}
function kNewTog(id){kNew=kNew.includes(id)?kNew.filter(x=>x!==id):kNew.concat(id);E('tkLbls').innerHTML=chipsOf(kNew,'kNewTog')}
function kNoteSave(){let t=E('ntTitle').value.trim(),x=E('ntText').value.trim();if(!t&&!x){alert('Écris quelque chose dans ta note.');return}
if(kEdit){let n=kNotes.find(y=>y.id===kEdit);if(n){n.title=t;n.text=x;n.labels=kSel.slice()}}else kNotes.push({id:Date.now(),title:t,text:x,labels:kSel.slice(),pin:false});kNoteCancel(true);kSave();kAll()}
function kNoteCancel(q){kEdit=null;kSel=[];E('ntTitle').value='';E('ntText').value='';E('ntSaveB').textContent='Ajouter la note';E('ntCancel').classList.add('hidden');if(!q)kAll()}
function kNoteEdit(id){let n=kNotes.find(y=>y.id===id);if(!n)return;kEdit=id;kSel=(n.labels||[]).slice();E('ntTitle').value=n.title||'';E('ntText').value=n.text||'';E('ntSaveB').textContent='Enregistrer les changements';E('ntCancel').classList.remove('hidden');kAll();E('ntTitle').scrollIntoView({block:'center'})}
function kNotePin(id){let n=kNotes.find(y=>y.id===id);if(n){n.pin=!n.pin;kSave();kAll()}}
function kNoteDel(id){if(confirm('Supprimer cette note ?')){kNotes=kNotes.filter(y=>y.id!==id);kSave();kAll()}}
function kLblPick(kind,id){let it=(kind==='note'?kNotes:tasks).find(y=>y.id===id);if(!it)return;if(!E('lblSel'))document.body.insertAdjacentHTML('beforeend','<div id="lblSel" class="hidden"><div class="onb-card"><h2>Libellés</h2><div class="chips" id="lblSelC" style="justify-content:center;margin:14px 0"></div><button class="primary full" onclick="E(\'lblSel\').classList.add(\'hidden\');kAll()">Terminé</button></div></div>');
let draw=()=>{it.labels=it.labels||[];E('lblSelC').innerHTML=kLbls.length?kLbls.map(l=>`<button class="chip ${it.labels.includes(l.id)?'on':''}" onclick="kItemTog('${kind}',${id},${l.id})">${escapeHTML(l.name)}</button>`).join(''):'<span class="small">Aucun libellé pour l’instant : crée-en un avec « + Libellé ».</span>'};kPickDraw=draw;draw();E('lblSel').classList.remove('hidden')}
let kPickDraw=()=>{};
function kItemTog(kind,id,lid){let it=(kind==='note'?kNotes:tasks).find(y=>y.id===id);if(!it)return;it.labels=it.labels||[];it.labels=it.labels.includes(lid)?it.labels.filter(x=>x!==lid):it.labels.concat(lid);kSave();kPickDraw()}
function kRender(){kBar();E('ntLbls').innerHTML=chipsOf(kSel,'kNoteTog');E('tkLbls').innerHTML=chipsOf(kNew,'kNewTog');
let l=kNotes.filter(n=>!kCur||(n.labels||[]).includes(kCur)).sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||b.id-a.id),
c=n=>`<div class="kn ${n.pin?'pin':''}"><div onclick="kNoteEdit(${n.id})">${n.title?'<b>'+escapeHTML(n.title)+'</b>':''}<p>${escapeHTML(n.text||'').replace(/\n/g,'<br>')}</p>${(n.labels||[]).length?'<div class="chips sm">'+n.labels.map(lnm).join('')+'</div>':''}</div><div class="kn-act"><button class="ico" onclick="kNotePin(${n.id})">${n.pin?'Désépingler':'Épingler'}</button><button class="ico" onclick="kLblPick('note',${n.id})">Libellés</button><button class="ico" onclick="kNoteDel(${n.id})">Supprimer</button></div></div>`;
E('ntList').innerHTML=l.length?'<div class="kcols">'+l.map(c).join('')+'</div>':'<div class="card empty">Aucune note'+(kCur?' avec ce libellé':'')+'.<br>Écris ta première note ci-dessus.</div>'}
function kDecorTasks(){document.querySelectorAll('#taskList .task').forEach(c=>{let m=c.innerHTML.match(/taskTog\((\d+)\)/),t=m&&tasks.find(x=>x.id===Number(m[1]));if(!t)return;if(kCur&&!(t.labels||[]).includes(kCur)){c.classList.add('hidden');return}
c.insertAdjacentHTML('beforeend','<div class="chips sm">'+(t.labels||[]).map(lnm).join('')+'<button class="chip add sm" onclick="kLblPick(\'task\','+t.id+')">+ libellé</button></div>')})}
function kAll(){kRender();renderNotes()}
{const rn=renderNotes;renderNotes=function(){rn();kDecorTasks()}}
{const ta=taskAdd;taskAdd=function(){let n=tasks.length;ta();if(kNew.length&&tasks.length>n){tasks[tasks.length-1].labels=kNew.slice();put('athleteTasks',tasks)}kNew=[];E('tkLbls').innerHTML=chipsOf(kNew,'kNewTog');renderNotes()}}
{const sp=showPage;showPage=function(id){sp(id);if(id==='notesPage')kAll()}}
kRender();
;
/* Lot : import GPX + suivi 10 km (37:00 le 29/08/2027) */
(function(){
const GOAL={d:10,s:37*60,date:'2027-08-29'};
const mmss=s=>{s=Math.round(s);let h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
const RUN=/course|running|footing|fractionn|trail/i;
document.querySelector('main').insertAdjacentHTML('beforeend','<section id="goal10Page" class="hidden"><button class="back" onclick="showPage(\'home\')">← Accueil</button><p class="small">OBJECTIF</p><h2>10 km en 37:00</h2><div id="goal10"></div></section>');
document.querySelector('#home .home-grid').insertAdjacentHTML('beforeend','<button class="home-tile" onclick="showPage(\'goal10Page\');goal10()"><strong>Objectif 10 km</strong><span>37:00 · 29 août 2027</span></button>');
document.querySelector('#history').insertAdjacentHTML('afterbegin','<div class="card"><button class="primary" onclick="document.getElementById(\'gpxFile\').click()">Importer une activité GPX</button><input id="gpxFile" type="file" accept=".gpx" style="display:none"><div id="gpxOut"></div></div>');

function dist(a,b){const r=Math.PI/180,x=(b.lon-a.lon)*r*Math.cos((a.lat+b.lat)*r/2),y=(b.lat-a.lat)*r;return Math.hypot(x,y)*6371000}
function trace(t){if(!t||t.length<2)return'';const k=Math.cos(t[0][0]*Math.PI/180),X=t.map(p=>p[1]*k),Y=t.map(p=>p[0]),x0=Math.min(...X),y1=Math.max(...Y),s=280/Math.max(Math.max(...X)-x0,y1-Math.min(...Y),1e-6);
return '<svg viewBox="-5 -5 290 290" width="100%" style="max-height:240px"><polyline fill="none" stroke="#FFB000" stroke-width="3" points="'+t.map((p,i)=>((X[i]-x0)*s).toFixed(1)+','+((y1-p[0])*s).toFixed(1)).join(' ')+'"/></svg>'}

function importGpx(text,file){
  const x=new DOMParser().parseFromString(text,'application/xml');
  const P=[...x.getElementsByTagName('trkpt')].map(n=>{const hr=[...n.getElementsByTagName('*')].find(e=>e.localName==='hr'),e=n.getElementsByTagName('ele')[0],t=n.getElementsByTagName('time')[0];
    return{lat:+n.getAttribute('lat'),lon:+n.getAttribute('lon'),ele:e?+e.textContent:null,t:t?Date.parse(t.textContent):null,hr:hr?+hr.textContent:null}});
  if(P.length<2||!P[0].t)throw new Error('Ce fichier ne contient pas de trace avec les heures. Exporte une activité, pas un itinéraire.');
  let m=0,move=0,up=0,ref=P[0].ele;
  for(let i=1;i<P.length;i++){const d=dist(P[i-1],P[i]),dt=(P[i].t-P[i-1].t)/1000;m+=d;if(dt>0&&d/dt>0.5)move+=dt;
    const e=P[i].ele;if(e!=null&&ref!=null){if(e-ref>=3){up+=e-ref;ref=e}else if(ref-e>=3)ref=e}}
  const km=m/1000;if(!km||!move)throw new Error('Distance ou durée introuvable.');
  const key=P[0].t;if(sessions.some(s=>s.gpxKey===key))throw new Error('Cette activité est déjà importée.');
  const hr=P.filter(p=>p.hr).map(p=>p.hr),when=new Date(key),nm=x.querySelector('trk > name'),type=x.querySelector('trk > type');
  const kind=(type?type.textContent:'')+' '+(nm?nm.textContent:'');
  let sport=/cycl|ride|bik|v[eé]lo/i.test(kind)?'Cyclisme':'Course à pied';
  if(!confirm('Activité détectée : '+sport+', '+km.toFixed(2)+' km.\nOK pour confirmer, Annuler pour choisir l’autre (course / vélo).'))sport=sport==='Cyclisme'?'Course à pied':'Cyclisme';
  const step=Math.max(1,Math.ceil(P.length/300)),mins=Math.round(move/60);
  const stats=['D+ '+Math.round(up)+' m',hr.length?'FC moy. '+Math.round(hr.reduce((a,b)=>a+b)/hr.length)+' / max '+Math.max(...hr):''].filter(Boolean).join(' • ');
  const s={id:Date.now(),gpxKey:key,name:nm?nm.textContent:file.replace(/\.gpx$/i,''),sport,date:localDate(when),time:when.toTimeString().slice(0,5),duration:mins,done:true,status:'done',actualDuration:mins,movingSec:Math.round(move),actualDistance:+km.toFixed(2),actualPace:mmss(move/km)+' /km',actualStats:stats,gpxTrack:P.filter((p,i)=>i%step===0).map(p=>[+p.lat.toFixed(5),+p.lon.toFixed(5)])};
  sessions.push(s);save();render();
  document.getElementById('gpxOut').innerHTML='<h3>'+escapeHTML(s.name)+'</h3><p>'+s.actualDistance+' km · '+mmss(move)+' · '+s.actualPace+'</p><p class="small">'+stats+'</p>'+trace(s.gpxTrack);
}
document.getElementById('gpxFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{importGpx(await f.text(),f.name)}catch(err){alert(err.message)}e.target.value=''};

window.goal10=function(){
  const days=Math.max(0,Math.ceil((parseDate(GOAL.date)-new Date())/864e5));
  const runs=sessions.filter(s=>(s.status==='done'||s.done)&&RUN.test(s.sport||'')&&+s.actualDistance>=3&&(s.movingSec||+s.actualDuration))
    .map(s=>({s,eq:(s.movingSec||s.actualDuration*60)*Math.pow(10/s.actualDistance,1.06)})).sort((a,b)=>a.s.date.localeCompare(b.s.date));
  let h='<div class="card"><h3>J-'+days+'</h3><p>Allure cible : <strong>'+mmss(GOAL.s/10)+' /km</strong></p></div>';
  if(!runs.length)h+='<div class="card">Importe ou valide une course d’au moins 3 km pour voir ton estimation.</div>';
  else{const best=Math.min(...runs.map(r=>r.eq)),gap=best-GOAL.s,last=runs.slice(-12),lo=Math.min(GOAL.s,...last.map(r=>r.eq)),hi=Math.max(...last.map(r=>r.eq),lo+1);
    const y=v=>15+(v-lo)/(hi-lo)*110,x=i=>15+i*(310/Math.max(last.length-1,1));
    h+='<div class="card"><p class="small">MEILLEURE ESTIMATION SUR 10 KM</p><h3>'+mmss(best)+'</h3><p>'+(gap>0?'Encore '+mmss(gap)+' à gagner':'Au niveau de l’objectif')+'</p><svg viewBox="0 0 340 140" width="100%"><line x1="0" x2="340" y1="'+y(GOAL.s)+'" y2="'+y(GOAL.s)+'" stroke="#fff" stroke-dasharray="5"/><polyline fill="none" stroke="#FFB000" stroke-width="3" points="'+last.map((r,i)=>x(i)+','+y(r.eq)).join(' ')+'"/>'+last.map((r,i)=>'<circle cx="'+x(i)+'" cy="'+y(r.eq)+'" r="4" fill="#FFB000"/>').join('')+'</svg><p class="small">Pointillés : 37:00. Plus le point est haut, plus tu es rapide. Estimation indicative : un footing lent donne un temps bien au-dessus de ton vrai niveau.</p></div>'}
  document.getElementById('goal10').innerHTML=h;
};
})();
;(function(){
const $=id=>document.getElementById(id),Q=s=>document.querySelector(s),get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const card=(sec,h,pos)=>sec&&sec.insertAdjacentHTML(pos||'beforeend','<div class="card">'+h+'</div>');
const page=(id,title,h)=>{Q('main').insertAdjacentHTML('beforeend','<section id="'+id+'" class="hidden"><button class="back" onclick="showPage(\'home\')">← Accueil</button><h2>'+title+'</h2>'+h+'</section>');Q('#home .home-grid').insertAdjacentHTML('beforeend','<button class="home-tile" onclick="showPage(\''+id+'\');mpRefresh()"><strong>'+title+'</strong></button>')};
const down=(name,text,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()};

/* voix + préréglages */
let voice=get('mpVoice',true),last='';
const say=t=>{if(voice&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';speechSynthesis.speak(u)}};
const PRE={'Boxe 3/1':[180,60,3,1,0,10],'Tabata':[20,10,8,1,0,10],'Gainage':[45,15,6,1,0,10]},IDS=['iWork','iRest','iRounds','iSets','iSetRest','iPrep'];
let mine=get('mpPresets',{});
card($('intervalPanel'),'<label><input type="checkbox" id="mpVoice" style="width:auto"> Annonces vocales</label><div id="mpPre" class="chips"></div><button id="mpSaveP">Enregistrer ces réglages</button>','afterbegin');
const drawPre=()=>{$('mpPre').innerHTML='';Object.entries({...PRE,...mine}).forEach(([n,v])=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{IDS.forEach((id,i)=>{if($(id))$(id).value=v[i]});prepareIntervals()};$('mpPre').append(b)})};drawPre();
$('mpSaveP').onclick=()=>{const n=prompt('Nom du préréglage');if(!n)return;mine[n]=IDS.map(id=>+($(id)?.value||0));put('mpPresets',mine);drawPre()};
$('mpVoice').checked=voice;$('mpVoice').onchange=e=>{voice=e.target.checked;put('mpVoice',voice)};
const watch=(id,f)=>$(id)&&new MutationObserver(()=>f($(id).textContent.trim())).observe($(id),{childList:true,characterData:true,subtree:true});
watch('intervalPhase',t=>{if(intervalRunning&&t!==last)say(t.toLowerCase());last=t});
watch('intervalClock',t=>{const m=t.match(/^00:0([123])$/);if(intervalRunning&&m)say(m[1])});

/* courbes par exercice */
page('progPage','Progression','<select id="mpEx" onchange="mpRefresh()"></select><div id="mpCurve"></div>');
const line=v=>{const M=Math.max(...v,1);return '<svg viewBox="-5 -5 330 110" width="100%"><polyline fill="none" stroke="#FFB000" stroke-width="3" points="'+v.map((n,i)=>(i*320/Math.max(v.length-1,1))+','+(100-n/M*100)).join(' ')+'"/></svg>'};
function curves(){const d={};sessions.slice().sort((a,b)=>a.date.localeCompare(b.date)).forEach(s=>(s.workout||[]).forEach(x=>(d[x.name]=d[x.name]||[]).push({max:Math.max(0,...x.sets.map(y=>+y.kg||0)),vol:x.sets.reduce((a,y)=>a+(+y.kg||0)*(+y.reps||0),0)})));
const sel=$('mpEx'),cur=sel.value;sel.innerHTML=Object.keys(d).map(n=>'<option>'+escapeHTML(n)+'</option>').join('');if(d[cur])sel.value=cur;const r=d[sel.value];
$('mpCurve').innerHTML=r?'<div class="card">Charge max : '+r.at(-1).max+' kg'+line(r.map(x=>x.max))+'</div><div class="card">Volume : '+r.at(-1).vol+' kg'+line(r.map(x=>x.vol))+'</div>':'<div class="card">Termine une séance avec « Lancer la séance ».</div>'}

/* plan sur plusieurs semaines + partage + export */
page('toolsPage','Plan et partage','<div class="card"><h3>Coller un plan</h3><p class="small">Une séance par ligne : 2027-01-04;Course à pied;Footing;4
