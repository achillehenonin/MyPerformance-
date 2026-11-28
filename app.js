const SPORTS=("Aïkido|Affirmations positives|Agilité|Aviron|Automassage|Badminton|Bain froid|Baseball|Basketball|Boxe anglaise|Boxe – Sparring|Boxe anglaise – Travail au sac|Boxe française (Savate)|Calisthenics|Capacité anaérobie|Capacité aérobie|Concentration mentale|Coordination|Corde à sauter|Course à pied|Course fractionnée|Cricket|CrossFit|Cyclisme|Danse|Échauffement|Équitation|Escalade|Escaliers|Étirements de récupération|Foam rolling|Football|Football américain|Force athlétique|Force explosive|Futsal|Gainage|Gestion du stress|Golf|Grappling|Gym douce|Gymnastique|Handball|Haltérophilie|HIIT|Hockey sur gazon|Hockey sur glace|Hydratation|Jiu-jitsu brésilien|Judo|Karaté|Kick-boxing|Lutte|Marathon|Marche sportive|Massage sportif|Méditation|Méditation de pleine conscience|Mobilité articulaire|MMA|Muay-thaï|Musculation|Natation|Nutrition sportive|Padel|Patinage artistique|Pilates|Plongée sous-marine|Plyométrie|Préparation physique générale (PPG)|Préparation physique spécifique (PPS)|Préparation physique pour sports de combat|Préparation psychologique|Proprioception|Qi Gong|Randonnée|Rameur|Relaxation|Repos et gestion de la fatigue|Respiration contrôlée|Rugby|Sauna|Ski alpin|Ski de fond|Snowboard|Sophrologie|Squash|Sprints|Street workout|Stretching|Surf|Suivi de la fréquence cardiaque|Taekwondo|Tai-chi|Tennis|Tennis de table|Tir à l’arc|Trail|Travail de confiance en soi|Travail de coordination|Travail de posture|Travail de vitesse|Travail de motivation|Triathlon|Visualisation mentale|Voile|Volleyball|Water-polo|Yoga|Autre").split("|");
const IC={user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 3h6"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',trophy:'<path d="M8 4h8v6a4 4 0 0 1-8 0z"/><path d="M8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 14v4M8 21h8M10 18h4"/>',medal:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',scale:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9a4 4 0 0 1 8 0M12 9l2-2"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',pin:'<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'};
Object.assign(IC,{"dumbbell": "<path d=\"M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11\"/>", "run": "<circle cx=\"14.5\" cy=\"4.5\" r=\"1.8\"/><path d=\"M13 9l-3 3 3 2-1 5M10 12l-3 1M13 14l3 1.5M9.5 20l2-4\"/>", "bike": "<circle cx=\"6\" cy=\"16\" r=\"3.5\"/><circle cx=\"18\" cy=\"16\" r=\"3.5\"/><path d=\"M6 16l4-8h5l3 8M10 8l4 8\"/>", "swim": "<path d=\"M2 17c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 11c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5\"/>", "glove": "<path d=\"M7 11V7a3 3 0 016 0v1h3a3 3 0 013 3v4a5 5 0 01-5 5h-3a4 4 0 01-4-4z\"/>", "lotus": "<path d=\"M12 20c-4 0-7-3-7-7 3 0 5 1 7 3 2-2 4-3 7-3 0 4-3 7-7 7zM12 16c-2-2-2-6 0-9 2 3 2 7 0 9z\"/>", "ball": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 4v16M4 12h16\"/>", "bolt": "<path d=\"M13 3L5 14h6l-1 7 8-11h-6z\"/>"});
function ic(n,z=16){return '<svg class="ic" width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
let store={};
function readStore(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return Array.isArray(v)?v:fallback}catch(e){return fallback}}
function readObjectStore(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v&&typeof v==='object'&&!Array.isArray(v)?v:fallback}catch(e){return fallback}}
function put(key,v){try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}}
function localDate(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function parseDate(str){let [y,m,d]=str.split('-').map(Number);return new Date(y,m-1,d)}
let sessions=readStore('athleteSessions',[]);
let competitions=readStore('athleteCompetitions',[]);
let favorites=readStore('athleteFavorites',[]);
let accountInfo=readObjectStore('athleteAccount',{});
let records=readStore('athleteRecords',[]);
let goals=readStore('athleteGoals',[]);
let physicalLogs=readStore('athletePhysicalLogs',[]);
let editingRecordId=null,editingGoalId=null,goalFilter='all',intervalHandle=null,intervalQueue=[],intervalIndex=0,intervalRemaining=0,intervalRunning=false,intervalAudio=null;
let selectedDate=localDate(new Date());
let editingId=null,reviewId=null,missedId=null,editingCompetitionId=null,seconds=0,interval=null;
function save(){put('athleteSessions',sessions)}
function saveCompetitionsStore(){put('athleteCompetitions',competitions)}
function saveRecordsStore(){put('athleteRecords',records)}
function saveGoalsStore(){put('athleteGoals',goals)}
function savePhysicalStore(){put('athletePhysicalLogs',physicalLogs)}
function escapeHTML(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function showPage(id){document.querySelectorAll('main section').forEach(s=>s.classList.add('hidden'));{let el=document.getElementById(id);el.classList.remove('hidden','page-in','page-sub');void el.offsetWidth;el.classList.add(/Form(Page)?$|^(reviewPage|missedPage|favoritesPage)$/.test(id)?'page-sub':'page-in')}if(id==='accountPage')loadAccountForm();render();if(id==='statsPage')renderStats();if(id==='physicalPage')renderPhysical();window.scrollTo({top:0,behavior:'smooth'})}
function fillSportSelects(){
 const opts=SPORTS.map(s=>`<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join('');
 document.getElementById('sSport').innerHTML=opts;
 document.getElementById('cSport').innerHTML=opts;
 ['rSport','gSport'].forEach(id=>document.getElementById(id).innerHTML='<option value="">Tous sports / non précisé</option>'+opts);
 ['fav1','fav2','fav3'].forEach((id,i)=>{document.getElementById(id).innerHTML='<option value="">— Aucun —</option>'+opts;document.getElementById(id).value=favorites[i]||''});
}
function renderFavorites(){
 const wrap=document.getElementById('favoriteShortcuts');
 wrap.innerHTML=[0,1,2].map(i=>favorites[i]?`<button class="favorite" onclick="quickAdd(${i})">${ic('star',14)} ${escapeHTML(favorites[i])}</button>`:`<button class="favorite empty-fav" onclick="showPage('favoritesPage')">+ Ajouter un favori</button>`).join('');
 document.getElementById('favoriteSportChoices').innerHTML=favorites.filter(Boolean).length?'<div class="small">Favoris : '+favorites.map((s,i)=>s?`<button type="button" class="favorite" style="display:inline-block;margin:5px 3px" onclick="chooseSport(${i})">${escapeHTML(s)}</button>`:'').join('')+'</div>':'';
}
function saveFavorites(){
 const values=['fav1','fav2','fav3'].map(id=>document.getElementById(id).value).filter(Boolean);
 if(new Set(values).size!==values.length){alert('Choisis trois sports différents.');return}
 favorites=values;put('athleteFavorites',favorites);fillSportSelects();renderFavorites();showPage('home');
}
function chooseSport(i){document.getElementById('sSport').value=favorites[i]}
function quickAdd(i){openForm();document.getElementById('sSport').value=favorites[i]}
function weekStart(){let d=parseDate(selectedDate);d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
function changeWeek(n){let d=weekStart();d.setDate(d.getDate()+n*7);selectedDate=localDate(d);render()}
function selectDay(date){selectedDate=date;render()}
function sessionDetails(s){
 if(s.club)return 'Séance en club • contenu prévu par le coach';
 return [s.warmup?'Échauffement : '+s.warmup:'',s.sets?'Séries : '+s.sets:'',s.reps?'Répétitions : '+s.reps:'',s.effort?'Temps d’effort : '+s.effort:'',s.rest?'Repos : '+s.rest:'',s.setRest?'Repos entre séries : '+s.setRest:'',s.content||''].filter(Boolean).join('\n');
}
function render(){
 let start=weekStart(),end=new Date(start);end.setDate(end.getDate()+6);
 document.getElementById('weekLabel').textContent=start.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' – '+end.toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
 let days=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
 document.getElementById('weekDays').innerHTML=days.map((name,i)=>{let d=new Date(start);d.setDate(d.getDate()+i);let date=localDate(d),has=sessions.some(s=>s.date===date);return `<button class="day ${date===selectedDate?'selected':''}" onclick="selectDay('${date}')"><span>${name}</span><strong>${d.getDate()}</strong>${has?'<div class="dot"></div>':'<div style="height:12px"></div>'}</button>`}).join('');
 let day=parseDate(selectedDate);
 document.getElementById('dayTitle').textContent=day.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
 let list=sessions.filter(s=>s.date===selectedDate).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
 document.getElementById('daySessions').innerHTML=list.length?list.map(s=>{
  let status=s.status||(s.done?'done':'planned');
  return `<div class="card session ${status==='done'?'complete':''}" id="sess-${s.id}">
   <div class="session-top"><span class="tag">${sportIcon(s.sport)}${escapeHTML(s.sport)}</span><span class="small">${escapeHTML(s.time||'Heure non définie')}</span></div>
   <h3>${escapeHTML(s.name)}</h3>
   <div class="small">${s.duration?s.duration+' min':'Durée non définie'} • ${escapeHTML(s.location||'Lieu non précisé')}</div>
   <p>${escapeHTML(sessionDetails(s)||'Aucun détail ajouté.')}</p>
   ${status==='done'?'<p class="green">'+ic('check',14)+' Séance terminée • Ressenti : '+(s.feeling||'—')+'/10</p>':''}
   ${status==='missed'?'<p class="status missed">Non réalisée : '+escapeHTML(s.missedReason||'Motif non précisé')+'</p><p>'+escapeHTML(s.missedComment||'')+'</p>':''}
   ${status==='planned'?`<p class="small" style="margin:12px 0 0">À toi de choisir : séance faite ou non ?</p><div class="session-actions" style="margin-top:8px"><button class="primary" onclick="completeSession(${s.id})">${ic('check',14)} Séance terminée ?</button><button class="danger" onclick="markMissed(${s.id})">Séance non réalisée ?</button><button class="secondary" onclick="editSession(${s.id})">Modifier</button><button class="secondary" onclick="deleteSession(${s.id})">Supprimer</button></div>`:`<div class="session-actions"><button class="secondary" onclick="editSession(${s.id})">Modifier</button><button class="secondary" onclick="deleteSession(${s.id})">Supprimer</button></div>`}
  </div>`}).join(''):'<div class="card empty">Aucun entraînement prévu ce jour.<br>Profite-en pour te reposer ou ajoute une séance !</div>';
 let today=localDate(new Date()),upcoming=sessions.filter(s=>(s.status||(s.done?'done':'planned'))==='planned'&&s.date>=today).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
 const next=upcoming[0];
 document.getElementById('homeNext').innerHTML=next?`<div class="home-next-card" role="button" tabindex="0" style="cursor:pointer" onclick="goToSession('${next.date}',${next.id})"><div class="session-top"><b>PROCHAINE SÉANCE</b><span class="tag">${sportIcon(next.sport)}${escapeHTML(next.sport)}</span></div><h3 style="margin:2px 0">${escapeHTML(next.name)}</h3><div class="home-next-meta"><span>${ic('calendar',14)} ${escapeHTML(parseDate(next.date).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</span><span>${ic('clock',14)} ${escapeHTML(next.time||'Heure à définir')}</span></div>${next.location?`<div class="small">${ic('pin',14)} ${escapeHTML(next.location)}</div>`:''}</div>`:'<div class="empty">Aucune prochaine séance programmée.</div>';
 document.getElementById('historyList').innerHTML=sessions.filter(s=>['done','missed'].includes(s.status||(s.done?'done':'planned'))).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(s=>`<div class="card"><b>${escapeHTML(s.name)}</b><p class="small">${escapeHTML(s.sport)} • ${s.date} • ${escapeHTML(s.location||'Lieu non précisé')}</p>${s.status==='missed'?'<span class="status missed">Non réalisée : '+escapeHTML(s.missedReason||'')+'</span>':'<span class="status done">Séance terminée</span>'}<p class="small">${s.status==='missed'?escapeHTML(s.missedComment||''):'Ressenti : '+(s.feeling||'—')+'/10'}</p>${s.comment?'<p>'+escapeHTML(s.comment)+'</p>':''}</div>`).join('')||'<div class="card empty">Ton historique est encore vide.</div>';
 renderCompetitions();renderRecords();renderGoals();
 let nextComp=competitions.filter(c=>c.date>=today).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))[0];
 document.getElementById('homeCompetition').innerHTML=nextComp?`<div class="card"><span class="tag">${escapeHTML(nextComp.sport)}</span><h3>${escapeHTML(nextComp.name)}</h3><p class="small">${nextComp.date} • ${escapeHTML(nextComp.time||'Heure à définir')} • ${escapeHTML(nextComp.place||'Lieu à définir')}</p></div>`:'<div class="card empty">Aucune compétition enregistrée.</div>';
 renderFavorites();
}
function resetSessionForm(){
 ['sName','sWarmup','sSets','sReps','sEffort','sRest','sSetRest','sContent','sDuration'].forEach(id=>document.getElementById(id).value='');
 document.getElementById('sDate').value=selectedDate;document.getElementById('sTime').value='18:00';document.getElementById('sLocation').selectedIndex=0;document.getElementById('sSport').value=favorites[0]||SPORTS[0];document.getElementById('clubSession').checked=false;toggleClubFields();
}
function openForm(){editingId=null;document.getElementById('formTitle').textContent='Nouvelle séance';resetSessionForm();showPage('formPage')}
function toggleClubFields(){document.getElementById('detailFields').classList.toggle('hidden',document.getElementById('clubSession').checked)}
function editSession(id){
 let s=sessions.find(x=>x.id===id);if(!s)return;editingId=id;
 document.getElementById('formTitle').textContent='Modifier la séance';
 document.getElementById('sName').value=s.name||'';document.getElementById('sSport').value=s.sport||SPORTS[0];document.getElementById('sDate').value=s.date;document.getElementById('sTime').value=s.time||'18:00';document.getElementById('sDuration').value=s.duration||'';document.getElementById('sLocation').value=s.location||'Autre';
 document.getElementById('clubSession').checked=!!s.club;document.getElementById('sWarmup').value=s.warmup||'';document.getElementById('sSets').value=s.sets||'';document.getElementById('sReps').value=s.reps||'';document.getElementById('sEffort').value=s.effort||'';document.getElementById('sRest').value=s.rest||'';document.getElementById('sSetRest').value=s.setRest||'';document.getElementById('sContent').value=s.content||'';toggleClubFields();showPage('formPage');
}
function saveSession(){
 let name=document.getElementById('sName').value.trim(),date=document.getElementById('sDate').value;if(!name||!date){alert('Ajoute un nom et une date.');return}
 let old=editingId!==null?sessions.find(s=>s.id===editingId):null;
 let data={name,sport:document.getElementById('sSport').value,date,time:document.getElementById('sTime').value,duration:Number(document.getElementById('sDuration').value)||0,location:document.getElementById('sLocation').value,club:document.getElementById('clubSession').checked,warmup:document.getElementById('sWarmup').value,sets:document.getElementById('sSets').value,reps:document.getElementById('sReps').value,effort:document.getElementById('sEffort').value,rest:document.getElementById('sRest').value,setRest:document.getElementById('sSetRest').value,content:document.getElementById('sContent').value};
 if(old)Object.assign(old,data);else sessions.push({id:Date.now(),...data,done:false,status:'planned'});
 selectedDate=date;save();showPage('planning');
}
function completeSession(id){reviewId=id;let s=sessions.find(x=>x.id===id);if(!s)return;document.getElementById('reviewName').textContent=s.name+' • '+s.sport;document.getElementById('feeling').value=5;document.getElementById('feelingValue').textContent='5 / 10';document.getElementById('reviewComment').value='';document.getElementById('actualDuration').value=s.actualDuration??s.duration??'';document.getElementById('actualDistance').value=s.actualDistance??'';document.getElementById('distanceWrap').classList.toggle('hidden',!usesDistance(s.sport));showPage('reviewPage')}
function finishSession(){let s=sessions.find(x=>x.id===reviewId);if(!s)return;s.done=true;s.status='done';s.feeling=Number(document.getElementById('feeling').value);s.actualDuration=Number(document.getElementById('actualDuration').value)||0;s.actualDistance=Number(document.getElementById('actualDistance').value)||0;s.comment=document.getElementById('reviewComment').value;save();showPage('planning')}
function markMissed(id){missedId=id;let s=sessions.find(x=>x.id===id);if(!s)return;document.getElementById('missedName').textContent=s.name+' • '+s.sport;document.getElementById('missedReason').selectedIndex=0;document.getElementById('missedComment').value='';showPage('missedPage')}
function confirmMissed(){let s=sessions.find(x=>x.id===missedId);if(!s)return;s.status='missed';s.done=false;s.missedReason=document.getElementById('missedReason').value;s.missedComment=document.getElementById('missedComment').value;save();showPage('planning')}
function deleteSession(id){if(confirm('Supprimer cette séance ?')){sessions=sessions.filter(s=>s.id!==id);save();render()}}
document.getElementById('feeling').addEventListener('input',e=>document.getElementById('feelingValue').textContent=e.target.value+' / 10');
function openCompetitionForm(){editingCompetitionId=null;document.getElementById('competitionFormTitle').textContent='Nouvelle compétition';['cName','cDate','cTime','cCallTime','cPlace','cNotes'].forEach(id=>document.getElementById(id).value='');document.getElementById('cSport').value=favorites[0]||SPORTS[0];showPage('competitionForm')}
function saveCompetition(){let name=document.getElementById('cName').value.trim(),date=document.getElementById('cDate').value;if(!name||!date){alert('Ajoute un nom et une date.');return}let item={id:editingCompetitionId||Date.now(),name,sport:document.getElementById('cSport').value,date,time:document.getElementById('cTime').value,callTime:document.getElementById('cCallTime').value,place:document.getElementById('cPlace').value,notes:document.getElementById('cNotes').value};if(editingCompetitionId){let i=competitions.findIndex(c=>c.id===editingCompetitionId);if(i>=0)competitions[i]=item}else competitions.push(item);saveCompetitionsStore();showPage('competitions')}
function editCompetition(id){let c=competitions.find(x=>x.id===id);if(!c)return;editingCompetitionId=id;document.getElementById('competitionFormTitle').textContent='Modifier la compétition';document.getElementById('cName').value=c.name;document.getElementById('cSport').value=c.sport;document.getElementById('cDate').value=c.date;document.getElementById('cTime').value=c.time||'';document.getElementById('cCallTime').value=c.callTime||'';document.getElementById('cPlace').value=c.place||'';document.getElementById('cNotes').value=c.notes||'';showPage('competitionForm')}
function deleteCompetition(id){if(confirm('Supprimer cette compétition ?')){competitions=competitions.filter(c=>c.id!==id);saveCompetitionsStore();render()}}
function renderCompetitions(){let sorted=competitions.slice().sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));document.getElementById('competitionList').innerHTML=sorted.length?sorted.map(c=>`<div class="card"><div class="competition-date">${c.date} • ${escapeHTML(c.time||'Heure à définir')}</div><h3>${escapeHTML(c.name)}</h3><span class="tag">${escapeHTML(c.sport)}</span><p class="small">${ic('pin',14)} ${escapeHTML(c.place||'Lieu 
