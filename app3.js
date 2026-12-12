function renderStats(){
  let month=document.getElementById('statsMonth');if(!month)return;
  if(!month.value)month.value=localDate(new Date()).slice(0,7);
  let m=month.value;
  let done=sessions.filter(s=>(s.status||(s.done?'done':'planned'))==='done'&&(s.date||'').startsWith(m));
  let by={};
  done.forEach(s=>{
    let key=s.sport||'Autre';
    if(!by[key])by[key]={count:0,minutes:0,km:0};
    by[key].count++;
    by[key].minutes+=Number(s.actualDuration||s.duration||0);
    by[key].km+=Number(s.actualDistance||0);
  });
  let totalMin=done.reduce((n,s)=>n+Number(s.actualDuration||s.duration||0),0),
      totalKm=done.reduce((n,s)=>n+Number(s.actualDistance||0),0);
  document.getElementById('statsSummary').innerHTML=`<div class="metric-grid"><div class="metric"><div class="small">SÉANCES TERMINÉES</div><div class="value">${done.length}</div></div><div class="metric"><div class="small">TEMPS D’ENTRAÎNEMENT</div><div class="value">${(totalMin/60).toFixed(1).replace('.',',')} h</div></div><div class="metric"><div class="small">DISTANCE TOTALE</div><div class="value">${totalKm.toFixed(1).replace('.',',')} km</div></div><div class="metric"><div class="small">SPORTS PRATIQUÉS</div><div class="value">${Object.keys(by).length}</div></div></div>`;
  let entries=Object.entries(by).sort((a,b)=>b[1].minutes-a[1].minutes);
  document.getElementById('statsBySport').innerHTML=entries.length?entries.map(([sport,v])=>`<div class="card"><div class="session-top"><b>${sportIcon(sport)} ${escapeHTML(sport)}</b><span class="tag">${v.count} séance${v.count>1?'s':''}</span></div><div class="metric-grid" style="margin-top:12px"><div><div class="small">TEMPS</div><b>${(v.minutes/60).toFixed(1).replace('.',',')} h</b></div><div><div class="small">DISTANCE</div><b>${v.km.toFixed(1).replace('.',',')} km</b></div></div></div>`).join(''):'<div class="card empty">Aucune séance terminée pour ce mois. Termine une séance et renseigne sa durée et sa distance pour alimenter tes statistiques.</div>';
}

function openPhysicalForm(){['pWeight','pHeight','pFat','pWaist','pChest','pArm','pThigh','pNotes'].forEach(id=>document.getElementById(id).value='');document.getElementById('pDate').value=localDate(new Date());showPage('physicalFormPage')}
function savePhysical(){let date=document.getElementById('pDate').value;if(!date){alert('Ajoute une date.');return}let item={id:Date.now(),date,weight:document.getElementById('pWeight').value,height:document.getElementById('pHeight').value,fat:document.getElementById('pFat').value,waist:document.getElementById('pWaist').value,chest:document.getElementById('pChest').value,arm:document.getElementById('pArm').value,thigh:document.getElementById('pThigh').value,notes:document.getElementById('pNotes').value};if(!['weight','height','fat','waist','chest','arm','thigh'].some(k=>String(item[k]).trim()!=='')){alert('Renseigne au moins une mesure.');return}physicalLogs.push(item);savePhysicalStore();showPage('physicalPage')}
function deletePhysical(id){if(confirm('Supprimer ces mesures ?')){physicalLogs=physicalLogs.filter(x=>x.id!==id);savePhysicalStore();renderPhysical()}}
function renderPhysical(){let latest=document.getElementById('physicalLatest'),history=document.getElementById('physicalHistory');if(!latest||!history)return;let list=physicalLogs.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));let p=list[0];latest.innerHTML=p?`<div class="card"><div class="competition-date">Dernière mise à jour • ${escapeHTML(p.date)}</div><div class="metric-grid" style="margin-top:12px">${[['Poids',p.weight,'kg'],['Taille',p.height,'cm'],['Masse grasse',p.fat,'%'],['Tour de taille',p.waist,'cm'],['Poitrine',p.chest,'cm'],['Bras',p.arm,'cm'],['Cuisse',p.thigh,'cm']].filter(x=>x[1]).map(x=>`<div class="metric"><div class="small">${x[0].toUpperCase()}</div><div class="value">${escapeHTML(x[1])} <small style="font-size:12px">${x[2]}</small></div></div>`).join('')}</div>${p.notes?`<p>${escapeHTML(p.notes)}</p>`:''}</div>`:'<div class="card empty">Aucune mesure enregistrée.</div>';history.innerHTML=list.length?list.map(x=>`<div class="card"><div class="session-top"><b>${escapeHTML(x.date)}</b><button class="danger" onclick="deletePhysical(${x.id})">Supprimer</button></div><div class="history-line"><span>Poids</span><b>${x.weight?escapeHTML(x.weight)+' kg':'—'}</b></div><div class="history-line"><span>Taille</span><b>${x.height?escapeHTML(x.height)+' cm':'—'}</b></div><div class="history-line"><span>Masse grasse</span><b>${x.fat?escapeHTML(x.fat)+' %':'—'}</b></div>${x.notes?`<p class="small">${escapeHTML(x.notes)}</p>`:''}</div>`).join(''):'<div class="card empty">Ton historique de mesures apparaîtra ici.</div>'}

function setTimerMode(mode){let sw=mode==='stopwatch';document.getElementById('stopwatchPanel').classList.toggle('hidden',!sw);document.getElementById('intervalPanel').classList.toggle('hidden',sw);document.getElementById('stopwatchTab').classList.toggle('active',sw);document.getElementById('intervalTab').classList.toggle('active',!sw)}
function prepareIntervals(){pauseIntervals();let work=Math.max(1,Number(document.getElementById('iWork').value)||30),rest=Math.max(0,Number(document.getElementById('iRest').value)||0),rounds=Math.max(1,Number(document.getElementById('iRounds').value)||1),sets=Math.max(1,Number(document.getElementById('iSets').value)||1),setRest=Math.max(0,Number(document.getElementById('iSetRest').value)||0);intervalQueue=[];for(let a=1;a<=sets;a++){for(let b=1;b<=rounds;b++){intervalQueue.push({label:'EFFORT',duration:work,set:a,round:b});if(rest>0&&b<rounds)intervalQueue.push({label:'REPOS',duration:rest,set:a,round:b})}if(a<sets&&setRest>0)intervalQueue.push({label:'RÉCUPÉRATION ENTRE SÉRIES',duration:setRest,set:a,round:rounds})}intervalIndex=0;intervalRemaining=intervalQueue[0].duration;renderIntervalState()}
function renderIntervalState(){let item=intervalQueue[intervalIndex];if(!item){document.getElementById('intervalPhase').textContent='Séance terminée !';document.getElementById('intervalClock').textContent='00:00';document.getElementById('intervalProgress').textContent='Bravo !';return}let mm=String(Math.floor(intervalRemaining/60)).padStart(2,'0'),ss=String(intervalRemaining%60).padStart(2,'0');document.getElementById('intervalPhase').textContent=item.label;document.getElementById('intervalClock').textContent=mm+':'+ss;document.getElementById('intervalProgress').textContent='Série '+item.set+' • Répétition '+item.round+' • Étape '+(intervalIndex+1)+'/'+intervalQueue.length}
function intervalBeep(){try{let C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!intervalAudio)intervalAudio=new C();let o=intervalAudio.createOscillator(),g=intervalAudio.createGain();o.connect(g);g.connect(intervalAudio.destination);o.frequency.value=880;g.gain.value=.12;o.start();o.stop(intervalAudio.currentTime+.18)}catch(e){}}
function startIntervals(){if(!intervalQueue.length||intervalIndex>=intervalQueue.length)prepareIntervals();if(intervalRunning||!intervalQueue.length)return;try{let C=window.AudioContext||window.webkitAudioContext;if(C&&!intervalAudio)intervalAudio=new C();if(intervalAudio&&intervalAudio.state==='suspended')intervalAudio.resume()}catch(e){}intervalRunning=true;intervalHandle=setInterval(()=>{if(intervalRemaining>0)intervalRemaining--;if(intervalRemaining<=0){intervalBeep();intervalIndex++;if(intervalIndex>=intervalQueue.length){pauseIntervals();renderIntervalState();return}intervalRemaining=intervalQueue[intervalIndex].duration}renderIntervalState()},1000)}
function pauseIntervals(){if(intervalHandle)clearInterval(intervalHandle);intervalHandle=null;intervalRunning=false}
function resetIntervals(){pauseIntervals();intervalIndex=0;if(intervalQueue.length)intervalRemaining=intervalQueue[0].duration;renderIntervalState()}

function loadAccountForm(){
  document.getElementById('accountName').value=accountInfo.name||'';
  document.getElementById('accountEmail').value=accountInfo.email||'';
  document.getElementById('accountPhone').value=accountInfo.phone||'';
  document.getElementById('accountBirth').value=accountInfo.birth||'';
}
function saveAccount(){
  accountInfo={name:document.getElementById('accountName').value.trim(),email:document.getElementById('accountEmail').value.trim(),phone:document.getElementById('accountPhone').value.trim(),birth:document.getElementById('accountBirth').value};
  put('athleteAccount',accountInfo);
  showPage('home');
}

function startTimer(){if(!interval)interval=setInterval(()=>{seconds++;updateClock()},1000)}
function stopTimer(){clearInterval(interval);interval=null}
function resetTimer(){stopTimer();seconds=0;updateClock()}
function updateClock(){let h=String(Math.floor(seconds/3600)).padStart(2,'0'),m=String(Math.floor(seconds%3600/60)).padStart(2,'0'),s=String(seconds%60).padStart(2,'0');document.getElementById('clock').textContent=h+':'+m+':'+s}

document.querySelectorAll('[data-ic]').forEach(e=>{e.innerHTML=ic(e.dataset.ic,e.classList.contains('tile-icon')?28:18)});
fillSportSelects();renderFavorites();document.getElementById('statsMonth').value=localDate(new Date()).slice(0,7);render();

function usesDistance(n){
  return /course|running|trail|marathon|marche|randonn|vélo|velo|cyclisme|cyclo|vtt|natation|nage|aviron|kayak|canoë|ski de fond|triathlon|duathlon|escaliers/i.test(n||'');
}

function sportCategory(n){
  const s=String(n||'');
  if(/muscu|force athl|haltér|force explosive|capacité anaérobie|corde à sauter|crossfit|calisthenics|street workout|préparation physique|gainage|plyométrie/i.test(s))return 'gym';
  if(/course|running|trail|marathon|marche|randonn|vélo|velo|cyclisme|cyclo|vtt|natation|nage|aviron|ski de fond|triathlon|capacité aérobie|sprint|escaliers/i.test(s))return 'endurance';
  return 'other';
}

function sportIcon(n){
  n=n||'';
  if(/muscu|haltér|force|crossfit|calisthenics|street workout|gainage|plyométrie|préparation physique/i.test(n))return ic('dumbbell',14);
  if(/course|running|trail|marathon|marche|sprint|escaliers/i.test(n))return ic('run',14);
  if(/vélo|velo|cyclisme|cyclo|vtt/i.test(n))return ic('bike',14);
  if(/natation|nage|plong|aviron|voile|water-polo|surf|randonn/i.test(n))return ic('swim',14);
  if(/boxe|kick|mma|muay|judo|karaté|lutte|aïkido|taekwondo|grappling|jiu|combat|savate/i.test(n))return ic('combat',14);
  if(/yoga|méditation|mental|récup|étirement|stretching|massage|bain|respiration|sophro|affirmation|pilates|automassage|sauna|qi gong|tai-chi|relaxation|repos|posture|stress|confiance|motivation|concentration/i.test(n))return ic('lotus',14);
  if(/tennis|badminton|padel|squash/i.test(n))return ic('racket',14);
  if(/foot|basket|volley|hand|rugby|baseball|cricket|futsal|hockey|golf/i.test(n))return ic('ball',14);
  if(/montagne|escalade|alpin/i.test(n))return ic('mountain',14);
  if(/ski|snowboard|patinage/i.test(n))return ic('snow',14);
  if(/danse|gym/i.test(n))return ic('dance',14);
  if(/tir à l’arc/i.test(n))return ic('target',14);
  return ic('bolt',14);
}

function goToSession(date,id){
  selectedDate=date;showPage('planning');
  setTimeout(function(){
    let el=document.getElementById('sess-'+id);
    if(el){el.scrollIntoView({block:'center',behavior:'smooth'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}
  },380);
}
