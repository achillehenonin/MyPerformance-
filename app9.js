const APP_V='4.1';
let wl=null;async function wakeOn(){try{if(navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){}}
wakeOn();document.addEventListener('click',wakeOn);
function chkVer(){if(!window.fetch)return;fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j&&j.v&&j.v!==APP_V&&!E('updBar'))document.body.insertAdjacentHTML('beforeend','<div id="updBar"><span>Nouvelle version disponible</span><button onclick="appUpdate()">Mettre à jour</button><button class="x" onclick="this.parentNode.remove()" aria-label="Fermer">×</button></div>')}).catch(()=>{})}
chkVer();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){wakeOn();chkVer()}});
[...E('accountPage').querySelectorAll('p.small')].forEach(p=>{if(/^Version /.test(p.textContent))p.textContent='Version '+APP_V});
/* chronomètre */
function swLayout(){let p=E('stopwatchPanel');if(!p||p.dataset.v)return;p.dataset.v=1;let a=p.querySelector('.actions');a.classList.add('hidden');a.insertAdjacentHTML('afterend','<div class="sw-actions"><button class="secondary full" onclick="swReset()">Reset</button><button class="primary full sw-go" id="swGo" onclick="swToggle()">Démarrer</button></div>')}
function swLabel(){let b=E('swGo');if(!b)return;b.textContent=interval?'Pause':(seconds>0?'Reprendre':'Démarrer');b.classList.toggle('pause',!!interval)}
function swToggle(){if(interval)stopTimer();else startTimer();swLabel()}
function swReset(){resetTimer();swLabel()}
swLayout();E('sndSel').insertAdjacentHTML('afterbegin','<option value="tabata">Tabata (un son par étape)</option>');
const PH={work:()=>{tone(988,0,.16,'square',.2);tone(1319,.16,.55,'square',.2)},rest:()=>{tone(523,0,.22,'sine',.35);tone(392,.26,.45,'sine',.35)},prep:()=>tone(784,0,.25,'sine',.3),end:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.16,.32,'triangle',.3)),tick:()=>tone(880,0,.1,'square',.12)};
const selSnd=()=>localStorage.getItem('athleteSound')||'tabata';
function playSnd(){if(selSnd()==='tabata'){snd();PH.work();setTimeout(PH.rest,1000)}else intervalBeep()}
function phaseSound(n){if(navigator.vibrate)navigator.vibrate(n?[160]:[120,80,120,80,300]);if(selSnd()!=='tabata'){intervalBeep();return}if(!n)PH.end();else PH[{EFFORT:'work',REPOS:'rest','PRÉPARATION':'prep'}[n.label]||'rest']()}
function startIntervals(){if(!intervalQueue.length||intervalIndex>=intervalQueue.length)prepareIntervals();if(intervalRunning||!intervalQueue.length)return;try{snd()}catch(e){}intervalRunning=true;
intervalHandle=setInterval(()=>{if(intervalRemaining>0)intervalRemaining--;if(intervalRemaining>0&&intervalRemaining<=3)try{selSnd()==='tabata'?PH.tick():tone(660,0,.12,'sine',.2)}catch(e){}
if(intervalRemaining<=0){try{phaseSound(intervalQueue[intervalIndex+1])}catch(e){}intervalIndex++;if(intervalIndex>=intervalQueue.length){pauseIntervals();renderIntervalState();return}intervalRemaining=intervalQueue[intervalIndex].duration}renderIntervalState()},1000)}
E('intervalClock').insertAdjacentHTML('afterend','<div class="ph-bar"><i id="phBar"></i></div>');
function renderIntervalState(){let it=intervalQueue[intervalIndex],P=E('intervalPhase'),C=E('intervalClock'),G=E('intervalProgress'),K=E('intervalCard');K.classList.remove('ph-prep','ph-work','ph-rest','ph-set','ph-done');
if(!it){P.textContent='Séance terminée !';C.textContent='00:00';G.textContent='Bravo !';K.classList.add('ph-done');E('phBar').style.width='100%';return}
C.textContent=String(Math.floor(intervalRemaining/60)).padStart(2,'0')+':'+String(intervalRemaining%60).padStart(2,'0');P.textContent=it.label==='EFFORT'?'EXERCICE':it.label;
G.textContent=it.set?'Série '+it.set+' • Répétition '+it.round+' • Étape '+(intervalIndex+1)+'/'+intervalQueue.length:'Prépare-toi…';K.classList.add({EFFORT:'ph-work',REPOS:'ph-rest','PRÉPARATION':'ph-prep'}[it.label]||'ph-set');E('phBar').style.width=Math.min(100,(1-intervalRemaining/it.duration)*100)+'%'}
/* planning : vue mois */
let pmView='week',pmDate=localDate(new Date());E('weekLabel').parentElement.id='wkHead';
E('wkHead').insertAdjacentHTML('beforebegin','<div class="timer-mode" id="pmTabs"><button id="pmW" class="active" onclick="pmSet(\'week\')">Semaine</button><button id="pmM" onclick="pmSet(\'month\')">Mois</button></div>');
E('weekDays').insertAdjacentHTML('afterend','<div id="monthView" class="hidden"></div>');
function pmSet(v){pmView=v;E('pmW').classList.toggle('active',v==='week');E('pmM').classList.toggle('active',v==='month');['wkHead','weekDays'].forEach(i=>E(i).classList.toggle('hidden',v==='month'));let t=document.querySelector('#planning .tpl-bar');if(t)t.classList.toggle('hidden',v==='month');E('monthView').classList.toggle('hidden',v!=='month');if(v==='month')renderMonth()}
function renderMonth(){let d0=parseDate(pmDate);d0.setDate(1);let y=d0.getFullYear(),m=d0.getMonth(),N=new Date(y,m+1,0).getDate(),off=(d0.getDay()+6)%7,td=localDate(new Date()),c='';for(let i=0;i<off;i++)c+='<span></span>';
for(let i=1;i<=N;i++){let k=localDate(new Date(y,m,i)),l=sessions.filter(s=>s.date===k),dn=l.filter(isDone).length,pl=l.filter(s=>!isDone(s)&&(s.status||'planned')!=='missed').length;c+=`<button class="mday ${k===selectedDate?'sel':''} ${k===td?'today':''}" onclick="pmPick('${k}')"><b>${i}</b><i>${pl?'<u class="dp"></u>':''}${dn?'<u class="dd"></u>':''}</i></button>`}
E('monthView').innerHTML=`<div class="week-head"><button onclick="pmMonth(-1)">‹</button><b>${d0.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</b><button onclick="pmMonth(1)">›</button></div><div class="mgrid">${DN.map(n=>`<em>${n}</em>`).join('')}${c}</div><p class="small"><u class="dp"></u> prévue · <u class="dd"></u> terminée</p>`}
function pmMonth(n){let d=parseDate(pmDate);d.setDate(1);d.setMonth(d.getMonth()+n);pmDate=localDate(d);renderMonth()}
function pmPick(k){selectedDate=k;render()}
/* suivi physique */
E('physicalLatest').insertAdjacentHTML('afterend','<div class="card" id="physCard"><label>Courbe d’évolution</label><select id="physSel" onchange="renderPhysChart()"><option value="weight">Poids (kg)</option><option value="fat">Masse grasse (%)</option><option value="waist">Tour de taille (cm)</option><option value="chest">Tour de poitrine (cm)</option><option value="arm">Tour de bras (cm)</option><option value="thigh">Tour de cuisse (cm)</option></select><div id="physChart"></div></div>');
function renderPhysChart(){let f=E('physSel').value,p=physicalLogs.filter(x=>x[f]!==''&&x[f]!=null&&!isNaN(Number(x[f]))).sort((a,b)=>a.date.localeCompare(b.date));if(p.length<2){E('physChart').innerHTML='<p class="small">Ajoute au moins 2 mesures pour voir la courbe.</p>';return}
let v=p.map(x=>Number(x[f])),mn=Math.min(...v),mx=Math.max(...v),rg=mx-mn||1,X=i=>34+i*(286/(p.length-1)),Y=n=>110-(n-mn)/rg*85,dl=v[v.length-1]-v[0];
E('physChart').innerHTML=`<svg viewBox="0 0 340 150" width="100%"><polyline fill="none" stroke="#FFB000" stroke-width="2" points="${v.map((n,i)=>X(i)+','+Y(n)).join(' ')}"/>${v.map((n,i)=>`<circle cx="${X(i)}" cy="${Y(n)}" r="3" fill="#FFB000"/>`).join('')}<text x="4" y="${Y(mx)+3}" font-size="9" fill="#8E9DB5">${mx}</text><text x="4" y="${Y(mn)+3}" font-size="9" fill="#8E9DB5">${mn}</text><text x="34" y="142" font-size="9" fill="#8E9DB5">${p[0].date}</text><text x="320" y="142" text-anchor="end" font-size="9" fill="#8E9DB5">${p[p.length-1].date}</text></svg><p class="small">Évolution : ${dl>0?'+':''}${dl.toFixed(1)} depuis le ${p[0].date}</p>`}
{const rp=renderPhysical;renderPhysical=function(){rp();renderPhysChart()}}
/* dernière performance */
function lastPerf(name,ex){let k=name.trim().toLowerCase(),b=null;sessions.filter(s=>s.workout&&s.id!==ex).sort((a,c)=>(c.date+(c.time||'')).localeCompare(a.date+(a.time||''))).some(s=>{let x=s.workout.find(e=>e.name.trim().toLowerCase()===k);if(x){let st=x.sets.filter(y=>y.done||(y.kg&&y.reps));if(st.length){b={date:s.date,sets:st};return true}}return false});return b}
{const wr=wkRender;wkRender=function(){wr();[...E('wkList').children].forEach((c,i)=>{let x=wk.ex[i],p=x&&lastPerf(x.name,wk.id),t=c.querySelector('.session-top');if(p&&t)t.insertAdjacentHTML('afterend','<p class="small wk-last">Dernière fois ('+p.date+') : '+p.sets.map(y=>(y.kg||'–')+' × '+(y.reps||'–')).join(' · ')+'</p>')})}}
function wkAddEx(){let n=E('wkNew').value.trim();if(!n)return;let p=lastPerf(n,wk.id);wk.ex.push({name:n,sets:p?p.sets.map(y=>({kg:y.kg,reps:y.reps,done:false})):[{kg:'',reps:'',done:false}]});E('wkNew').value='';wkSave();wkRender()}
document.write('<script src="app10.js"><\/script>');
