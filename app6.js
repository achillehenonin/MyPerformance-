const APP_VERSION='4.3';
let wk=null,wkTimer=null;try{wk=JSON.parse(localStorage.getItem('athleteWorkout')||'null')}catch(e){}
function wkSave(){put('athleteWorkout',wk)}

function canLaunchWorkout(sport){
  return sportCategory(sport)==='gym';
}

function wkStart(id){
  let s=sessions.find(x=>x.id===id);if(!s)return;
  if(!wk||wk.id!==id)wk={id,start:Date.now(),ex:[],restEnd:0};
  wkSave();
  E('wkName').textContent=s.name;
  E('wkSport').textContent=(s.sport||'SÉANCE EN COURS').toUpperCase();
  showPage('workoutPage');
  wkRender();
  clearInterval(wkTimer);
  wkTimer=setInterval(wkTick,500);
  wkTick();
}

function wkRender(){
  E('wkList').innerHTML=wk.ex.map((x,i)=>`<div class="card"><div class="session-top"><b>${escapeHTML(x.name)}</b><button class="ico" onclick="wkDelEx(${i})" aria-label="Supprimer">×</button></div><div class="wk-row wk-head"><span>#</span><span>KG</span><span>REPS</span><span></span></div>${x.sets.map((s,j)=>`<div class="wk-row ${s.done?'ok':''}"><span>${j+1}</span><input type="number" inputmode="decimal" value="${s.kg}" onchange="wkSet(${i},${j},'kg',this.value)"><input type="number" inputmode="numeric" value="${s.reps}" onchange="wkSet(${i},${j},'reps',this.value)"><button class="chk" onclick="wkTog(${i},${j})">${s.done?'✓':''}</button></div>`).join('')}<button class="secondary full" onclick="wkAddSet(${i})">+ Série</button></div>`).join('')||'<div class="card empty">Ajoute ton premier exercice ci-dessous.</div>';
}
function wkAddEx(){let n=E('wkNew').value.trim();if(!n)return;wk.ex.push({name:n,sets:[{kg:'',reps:'',done:false}]});E('wkNew').value='';wkSave();wkRender()}
function wkDelEx(i){if(confirm('Supprimer cet exercice ?')){wk.ex.splice(i,1);wkSave();wkRender()}}
function wkAddSet(i){let a=wk.ex[i].sets,l=a[a.length-1]||{kg:'',reps:''};a.push({kg:l.kg,reps:l.reps,done:false});wkSave();wkRender()}
function wkSet(i,j,f,v){wk.ex[i].sets[j][f]=v;wkSave()}
function wkTog(i,j){let s=wk.ex[i].sets[j];s.done=!s.done;if(s.done){let r=Math.max(0,Number(E('wkRestSec').value)||0);if(r){wk.restEnd=Date.now()+r*1000;try{snd()}catch(e){}}}wkSave();wkRender();wkTick()}
function wkRestAdj(n){if(wk&&wk.restEnd){wk.restEnd+=n*1000;wkSave();wkTick()}}
function wkRestStop(){if(wk){wk.restEnd=0;wkSave();wkTick()}}
function wkTick(){
  if(!wk)return;
  let f=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0'),
      t=Math.floor((Date.now()-wk.start)/1000);
  E('wkClock').textContent=(t>=3600?Math.floor(t/3600)+':':'')+f(t%3600);
  let r=wk.restEnd?Math.ceil((wk.restEnd-Date.now())/1000):0;
  if(wk.restEnd&&r<=0){wk.restEnd=0;wkSave();try{SOUNDS.beep()}catch(e){}r=0}
  E('wkRest').textContent=r>0?f(r):'--';
  E('wkRestBar').classList.toggle('hidden',!(r>0));
}
function wkQuit(){clearInterval(wkTimer);showPage('planning')}

function wkFinish(){
  if(!confirm('Terminer la séance ?'))return;
  let s=sessions.find(x=>x.id===wk.id);if(!s)return;
  clearInterval(wkTimer);
  s.workout=wk.ex.map(x=>({name:x.name,sets:x.sets.filter(y=>y.done||y.kg||y.reps)})).filter(x=>x.sets.length);
  let mins=Math.max(1,Math.round((Date.now()-wk.start)/60000));
  save();wk=null;put('athleteWorkout',null);
  completeSession(s.id);
  let d=E('actualDuration');if(d)d.value=mins;
}

function addLaunch(){
  document.querySelectorAll('#daySessions .session').forEach(c=>{
    let id=Number(c.id.replace('sess-','')),s=sessions.find(x=>x.id===id),b=c.querySelector('[onclick^="completeSession"]');
    if(!s||!canLaunchWorkout(s.sport))return;
    if(b&&!c.querySelector('.wk-go')){
      b.insertAdjacentHTML('beforebegin','<button class="primary wk-go" onclick="wkStart('+id+')">'+(wk&&wk.id===id?'Reprendre la séance':'Lancer la séance')+'</button>');
    }
    if(s.workout&&s.workout.length&&!c.querySelector('.wk-sum')){
      let n=0,v=0;s.workout.forEach(x=>x.sets.forEach(y=>{n++;v+=(Number(y.kg)||0)*(Number(y.reps)||0)}));
      c.insertAdjacentHTML('beforeend','<p class="small wk-sum">'+s.workout.length+' exercices · '+n+' séries'+(v?' · volume '+Math.round(v)+' kg':'')+'</p>');
    }
  });
}

{const r0=render;render=function(){r0();addLaunch()}}

E('accountPage').insertAdjacentHTML('beforeend','<div class="card"><h3>Sauvegarde et version</h3><p class="small">Tes données sont enregistrées sur ce téléphone. Exporte-les pour ne rien perdre si tu changes de téléphone.</p><button class="secondary full" onclick="bkExport()">Exporter mes données</button><button class="secondary full" style="margin-top:8px" onclick="E(\'bkFile\').click()">Restaurer une sauvegarde</button><input type="file" id="bkFile" accept=".json,application/json" hidden onchange="bkImport(this)"><button class="secondary full" style="margin-top:8px" onclick="appUpdate()">Mettre à jour l’app</button><p class="small">Version '+APP_VERSION+'</p></div>');
function bkExport(){let o={};for(let i=0;i<localStorage.length;i++){let k=localStorage.key(i);if(k.startsWith('athlete'))o[k]=localStorage.getItem(k)}let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='myperformance-sauvegarde-'+localDate(new Date())+'.json';document.body.appendChild(a);a.click();a.remove()}
function bkImport(inp){let f=inp.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let o=JSON.parse(r.result);if(!confirm('Remplacer tes données actuelles par cette sauvegarde ?'))return;Object.keys(o).filter(k=>k.startsWith('athlete')).forEach(k=>localStorage.setItem(k,o[k]));location.reload()}catch(e){alert('Fichier non valide.')}};r.readAsText(f)}
async function appUpdate(){try{for(const x of await navigator.serviceWorker.getRegistrations())await x.unregister();for(const k of await caches.keys())await caches.delete(k)}catch(e){}location.reload()}

render();
document.write('<script src="app7.js"><\/script>');
