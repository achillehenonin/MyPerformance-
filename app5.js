function snd(){
  let C=window.AudioContext||window.webkitAudioContext;
  if(!intervalAudio)intervalAudio=new C();
  if(intervalAudio.state==='suspended')intervalAudio.resume();
  return intervalAudio;
}
function tone(f,t0,d,type,vol){
  let c=snd(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;
  o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(c.destination);
  g.gain.setValueTimeAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.start(t);o.stop(t+d);
}
const SOUNDS={
  bell:()=>[0,.5,1].forEach(t=>{tone(1250,t,1.2,'sine',.3);tone(2510,t,.8,'sine',.12);tone(3300,t,.4,'sine',.06)}),
  gong:()=>{tone(130,0,3.2,'sine',.4);tone(196,0,2.6,'sine',.25);tone(262,0,2,'triangle',.12)},
  gongDeep:()=>{tone(92,0,3.6,'sine',.45);tone(138,0,2.8,'triangle',.22)},
  whistle:()=>{tone(2900,0,.8,'triangle',.18);tone(3100,.1,.7,'triangle',.1)},
  doubleWhistle:()=>{tone(2950,0,.22,'triangle',.2);tone(2950,.32,.35,'triangle',.22)},
  buzzer:()=>tone(440,0,1,'square',.12),
  beep:()=>{tone(880,0,.2,'sine',.25);tone(880,.3,.2,'sine',.25)},
  tripleBeep:()=>{[0,.22,.44].forEach(t=>tone(1046,t,.14,'sine',.24))},
  chime:()=>{tone(784,0,.45,'sine',.22);tone(1046,.16,.55,'sine',.22);tone(1318,.32,.7,'sine',.2)},
  alert:()=>{[0,.25,.5,.75].forEach(t=>tone(620+(t*400),t,.15,'sawtooth',.14))},
  none:()=>{}
};

function enhanceSoundSelect(){
  const sel=E('sndSel');
  if(!sel||sel.dataset.enhanced)return;
  sel.dataset.enhanced='1';
  sel.innerHTML=`
    <option value="bell">Cloche de boxe</option>
    <option value="gong">Gong</option>
    <option value="gongDeep">Gong grave</option>
    <option value="whistle">Sifflet</option>
    <option value="doubleWhistle">Double sifflet</option>
    <option value="buzzer">Buzzer</option>
    <option value="beep">Double bip</option>
    <option value="tripleBeep">Triple bip rapide</option>
    <option value="chime">Carillon</option>
    <option value="alert">Alerte montante</option>
    <option value="none">Aucun son</option>
  `;
  sel.value=localStorage.getItem('athleteSound')||'bell';
}
enhanceSoundSelect();

function setSnd(v){try{localStorage.setItem('athleteSound',v)}catch(e){}}
function playSnd(){intervalBeep()}
function intervalBeep(){try{(SOUNDS[localStorage.getItem('athleteSound')||'bell']||SOUNDS.bell)()}catch(e){}}

function renderIntervalState(){
  let it=intervalQueue[intervalIndex],P=E('intervalPhase'),C=E('intervalClock'),G=E('intervalProgress');
  if(!it){P.textContent='Séance terminée !';C.textContent='00:00';G.textContent='Bravo !';return}
  C.textContent=String(Math.floor(intervalRemaining/60)).padStart(2,'0')+':'+String(intervalRemaining%60).padStart(2,'0');
  P.textContent=it.label;
  G.textContent=it.set?'Série '+it.set+' • Répétition '+it.round+' • Étape '+(intervalIndex+1)+'/'+intervalQueue.length:'Prépare-toi…';
}

function prepareIntervals(){
  pauseIntervals();
  let n=id=>Math.max(0,Number(E(id).value)||0),
      work=Math.max(1,Number(E('iWork').value)||30),
      rest=n('iRest'),rounds=Math.max(1,Number(E('iRounds').value)||1),
      sets=Math.max(1,Number(E('iSets').value)||1),setRest=n('iSetRest'),prep=n('iPrep');
  intervalQueue=[];
  if(prep>0)intervalQueue.push({label:'PRÉPARATION',duration:prep,set:0,round:0});
  for(let a=1;a<=sets;a++){
    for(let b=1;b<=rounds;b++){
      intervalQueue.push({label:'EFFORT',duration:work,set:a,round:b});
      if(rest>0&&b<rounds)intervalQueue.push({label:'REPOS',duration:rest,set:a,round:b});
    }
    if(a<sets&&setRest>0)intervalQueue.push({label:'RÉCUPÉRATION ENTRE SÉRIES',duration:setRest,set:a,round:rounds});
  }
  intervalIndex=0;intervalRemaining=intervalQueue[0].duration;renderIntervalState();
}

function startIntervals(){
  if(!intervalQueue.length||intervalIndex>=intervalQueue.length)prepareIntervals();
  if(intervalRunning||!intervalQueue.length)return;
  try{snd()}catch(e){}
  intervalRunning=true;
  intervalHandle=setInterval(()=>{
    if(intervalRemaining>0)intervalRemaining--;
    if(intervalRemaining>0&&intervalRemaining<=3)try{tone(660,0,.12,'sine',.2)}catch(e){}
    if(intervalRemaining<=0){
      intervalBeep();intervalIndex++;
      if(intervalIndex>=intervalQueue.length){pauseIntervals();renderIntervalState();return}
      intervalRemaining=intervalQueue[intervalIndex].duration;
    }
    renderIntervalState();
  },1000);
}

function toggleFs(id){
  let e=E(id),on=!e.classList.contains('fs'),b=e.querySelector('.fsopen');
  e.classList.toggle('fs',on);
  if(b)b.textContent=on?'Quitter le plein écran':'Plein écran';
  try{if(on&&e.requestFullscreen)e.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen()}catch(x){}
}
document.addEventListener('fullscreenchange',()=>{
  if(!document.fullscreenElement)document.querySelectorAll('.fs').forEach(e=>{e.classList.remove('fs');let b=e.querySelector('.fsopen');if(b)b.textContent='Plein écran'});
});

let crId=null;
function openCompResult(id){let c=competitions.find(x=>x.id===id);if(!c)return;crId=id;E('crTitle').textContent=c.name;E('crResult').value=c.result||'Gagné';E('crScore').value=c.score||'';E('crDetails').value=c.resultNotes||'';E('crAdd').checked=!c.recordId;showPage('competitionResult')}
function addCompRecord(c){let data={name:c.name+(c.result?' — '+c.result:''),sport:c.sport,place:c.place||'',date:c.date,details:[c.result,c.score,c.resultNotes].filter(Boolean).join(' · ')},i=records.findIndex(r=>r.id===c.recordId);if(i>=0)records[i]={...records[i],...data};else{c.recordId=Date.now();records.push({id:c.recordId,...data})}saveRecordsStore()}
function saveCompResult(){let c=competitions.find(x=>x.id===crId);if(!c)return;c.done=true;c.result=E('crResult').value;c.score=E('crScore').value.trim();c.resultNotes=E('crDetails').value.trim();if(E('crAdd').checked)addCompRecord(c);saveCompetitionsStore();showPage('competitions')}
function compToRecords(id){let c=competitions.find(x=>x.id===id);if(!c)return;addCompRecord(c);saveCompetitionsStore();renderCompetitions();alert('Ajoutée à tes records.')}
function renderCompetitions(){let s=competitions.slice().sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));E('competitionList').innerHTML=s.length?s.map(c=>`<div class="card"><div class="competition-date">${c.date} • ${escapeHTML(c.time||'Heure à définir')}</div><h3>${escapeHTML(c.name)}</h3><span class="tag">${sportIcon(c.sport)}${escapeHTML(c.sport)}</span>${c.done?` <span class="tag">${escapeHTML(c.result||'Faite')}</span>`:''}<p class="small">${ic('pin',14)} ${escapeHTML(c.place||'Lieu à définir')}</p>${c.callTime?'<p class="small">Convocation : '+escapeHTML(c.callTime)+'</p>':''}${c.notes?'<p>'+escapeHTML(c.notes)+'</p>':''}${c.done&&(c.score||c.resultNotes)?'<p>'+escapeHTML([c.score,c.resultNotes].filter(Boolean).join(' · '))+'</p>':''}<div class="session-actions"><button class="primary" onclick="openCompResult(${c.id})">${c.done?'Modifier le résultat':'Compétition faite'}</button>${c.done&&!c.recordId?`<button class="secondary" onclick="compToRecords(${c.id})">Ajouter aux records</button>`:''}<button class="secondary" onclick="editCompetition(${c.id})">Modifier</button><button class="danger" onclick="deleteCompetition(${c.id})">Supprimer</button></div></div>`).join(''):'<div class="card empty">Aucune compétition enregistrée. Ajoute ton prochain objectif !</div>'}

let tpl=readStore('athleteTemplate',[]),tasks=readStore('athleteTasks',[]),noteTab='today';
const TPLF=['name','sport','time','duration','location','club','warmup','sets','reps','effort','rest','setRest','content','targetKm','targetPace'];
E('weekDays').insertAdjacentHTML('afterend','<div class="tpl-bar"><button class="secondary" onclick="tplSave()">Enregistrer cette semaine comme semaine type</button><button class="secondary" onclick="tplOpen()">Coller la semaine type</button></div><div class="card hidden" id="tplPanel"><b>Coller la semaine type</b><p class="small" id="tplInfo"></p><label>À partir de la semaine du</label><input type="date" id="tplStart"><label>Sur combien de semaines ?</label><input type="number" id="tplWeeks" min="1" max="104" value="4" inputmode="numeric"><button class="primary full" onclick="tplPaste()">Coller</button><button class="secondary full" onclick="E(\'tplPanel\').classList.add(\'hidden\')">Fermer</button></div>');
function tplSave(){let s=weekStart(),e=new Date(s);e.setDate(e.getDate()+7);let a=localDate(s),b=localDate(e),l=sessions.filter(x=>x.date>=a&&x.date<b);if(!l.length){alert('Aucune séance cette semaine : ajoute d’abord tes séances, puis enregistre la semaine comme semaine type.');return}if(tpl.length&&!confirm('Remplacer ta semaine type actuelle ?'))return;tpl=l.map(x=>{let o={dow:(parseDate(x.date).getDay()+6)%7};TPLF.forEach(f=>o[f]=x[f]);return o});put('athleteTemplate',tpl);alert(tpl.length+' séances enregistrées comme semaine type.')}
function tplOpen(){if(!tpl.length){alert('Enregistre d’abord une semaine type : mets tes séances dans une semaine, puis touche « Enregistrer cette semaine comme semaine type ».');return}let n=weekStart();n.setDate(n.getDate()+7);E('tplInfo').textContent='Ta semaine type contient '+tpl.length+' séances. Tes séances déjà prévues ne sont pas supprimées.';E('tplStart').value=localDate(n);E('tplPanel').classList.remove('hidden');E('tplPanel').scrollIntoView({behavior:'smooth',block:'center'})}
function tplPaste(){let d=E('tplStart').value,n=Math.min(104,Math.max(1,Number(E('tplWeeks').value)||1));if(!d)return;let m=mon(d),c=0;for(let w=0;w<n;w++)tpl.forEach(t=>{let x=new Date(m);x.setDate(x.getDate()+w*7+t.dow);let day=localDate(x);if(sessions.some(s=>s.date===day&&s.time===t.time&&s.name===t.name))return;let o={id:Date.now()+c,date:day,done:false,status:'planned'};TPLF.forEach(f=>o[f]=t[f]);sessions.push(o);c++});save();E('tplPanel').classList.add('hidden');alert(c+' séances ajoutées sur '+n+' semaine(s). Tu peux les modifier une par une.');render()}

Object.assign(IC,{note:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>'});
const NT=[['today','Aujourd’hui'],['tomorrow','Demain'],['week','Cette semaine'],['month','Ce mois'],['year','Cette année']];
function noteKey(t){let d=new Date();if(t==='tomorrow')d.setDate(d.getDate()+1);let k=localDate(d);return t==='today'||t==='tomorrow'?['day',k]:t==='week'?['week',localDate(mon(k))]:t==='month'?['month',k.slice(0,7)]:['year',k.slice(0,4)]}
function renderNotes(){
  E('noteTabs').innerHTML=NT.map(t=>`<button class="${t[0]===noteTab?'active':''}" onclick="noteSet('${t[0]}')">${t[1]}</button>`).join('');
  let [sc,k]=noteKey(noteTab),l=tasks.filter(t=>t.scope===sc&&t.key===k).sort((a,b)=>((a.done?1:0)-(b.done?1:0))||((b.star?1:0)-(a.star?1:0))||(a.id-b.id));
  E('noteLabel').textContent=sc==='day'?dayLabel(k):sc==='week'?'Semaine du '+parseDate(k).toLocaleDateString('fr-FR',{day:'numeric',month:'long'}):sc==='month'?parseDate(k+'-01').toLocaleDateString('fr-FR',{month:'long',year:'numeric'}):'Année '+k;
  E('taskList').innerHTML=l.length?l.map(t=>`<div class="card task ${t.star?'star':''}"><div class="task-row ${t.done?'done':''}"><button class="chk" onclick="taskTog(${t.id})" aria-label="Terminer">${t.done?'✓':''}</button><span class="tt">${escapeHTML(t.text)}</span><button class="ico ${t.star?'on':''}" onclick="taskStar(${t.id})" aria-label="Mettre en évidence">${t.star?'★':'☆'}</button><button class="ico" onclick="taskSub(${t.id})" aria-label="Ajouter une sous-tâche">+</button><button class="ico" onclick="taskDel(${t.id})" aria-label="Supprimer">×</button></div>${(t.subs||[]).map(s=>`<div class="task-row sub ${s.done?'done':''}"><button class="chk" onclick="subTog(${t.id},${s.id})">${s.done?'✓':''}</button><span class="tt">${escapeHTML(s.text)}</span><button class="ico" onclick="subDel(${t.id},${s.id})">×</button></div>`).join('')}</div>`).join(''):'<div class="card empty">Aucune tâche ici.<br>Ajoute ta première tâche ci-dessus.</div>';
}
function taskSave(){put('athleteTasks',tasks);renderNotes();if(typeof renderHomeStructured==='function')renderHomeStructured()}
function noteSet(t){noteTab=t;renderNotes()}
function taskAdd(){let x=E('taskText').value.trim();if(!x)return;let [sc,k]=noteKey(noteTab);tasks.push({id:Date.now(),text:x,scope:sc,key:k,done:false,star:false,subs:[]});E('taskText').value='';taskSave()}
function taskTog(id){let t=tasks.find(x=>x.id===id);if(t){t.done=!t.done;taskSave()}}
function taskStar(id){let t=tasks.find(x=>x.id===id);if(t){t.star=!t.star;taskSave()}}
function taskSub(id){let x=prompt('Sous-tâche :');if(!x||!x.trim())return;let t=tasks.find(y=>y.id===id);if(t){(t.subs=t.subs||[]).push({id:Date.now(),text:x.trim(),done:false});taskSave()}}
function subTog(id,sid){let t=tasks.find(y=>y.id===id),s=t&&t.subs.find(z=>z.id===sid);if(s){s.done=!s.done;taskSave()}}
function subDel(id,sid){let t=tasks.find(y=>y.id===id);if(t){t.subs=t.subs.filter(z=>z.id!==sid);taskSave()}}
function taskDel(id){if(confirm('Supprimer cette tâche ?')){tasks=tasks.filter(x=>x.id!==id);taskSave()}}

{const sp2=showPage;showPage=function(id){sp2(id);if(id==='notesPage')renderNotes();if(id==='timerPage')enhanceSoundSelect()}}
{const hc=E('homeCompetition');hc.style.cursor='pointer';hc.setAttribute('role','button');hc.setAttribute('tabindex','0');hc.onclick=()=>showPage('competitions');hc.onkeydown=e=>{if(e.key==='Enter')showPage('competitions')}}
document.write('<script src="app6.js"><\/script>');
