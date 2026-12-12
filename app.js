const SPORTS=("Aïkido|Affirmations positives|Agilité|Aviron|Automassage|Badminton|Bain froid|Baseball|Basketball|Boxe anglaise|Boxe – Sparring|Boxe anglaise – Travail au sac|Boxe française (Savate)|Calisthenics|Capacité anaérobie|Capacité aérobie|Concentration mentale|Coordination|Corde à sauter|Course à pied|Course fractionnée|Cricket|CrossFit|Cyclisme|Danse|Échauffement|Équitation|Escalade|Escaliers|Étirements de récupération|Foam rolling|Football|Football américain|Force athlétique|Force explosive|Futsal|Gainage|Gestion du stress|Golf|Grappling|Gym douce|Gymnastique|Handball|Haltérophilie|HIIT|Hockey sur gazon|Hockey sur glace|Hydratation|Jiu-jitsu brésilien|Judo|Karaté|Kick-boxing|Lutte|Marathon|Marche sportive|Massage sportif|Méditation|Méditation de pleine conscience|Mobilité articulaire|MMA|Muay-thaï|Musculation|Natation|Nutrition sportive|Padel|Patinage artistique|Pilates|Plongée sous-marine|Plyométrie|Préparation physique générale (PPG)|Préparation physique spécifique (PPS)|Préparation physique pour sports de combat|Préparation psychologique|Proprioception|Qi Gong|Randonnée|Rameur|Relaxation|Repos et gestion de la fatigue|Respiration contrôlée|Rugby|Sauna|Ski alpin|Ski de fond|Snowboard|Sophrologie|Squash|Sprints|Street workout|Stretching|Surf|Suivi de la fréquence cardiaque|Taekwondo|Tai-chi|Tennis|Tennis de table|Tir à l’arc|Trail|Travail de confiance en soi|Travail de coordination|Travail de posture|Travail de vitesse|Travail de motivation|Triathlon|Visualisation mentale|Voile|Volleyball|Water-polo|Yoga|Autre").split("|");

const IC={
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 3h6"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  trophy:'<path d="M8 4h8v6a4 4 0 0 1-8 0z"/><path d="M8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 14v4M8 21h8M10 18h4"/>',
  medal:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  scale:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 9a4 4 0 0 1 8 0M12 9l2-2"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  run:'<circle cx="14.5" cy="4.5" r="1.8"/><path d="M13 9l-3 3 3 2-1 5M10 12l-3 1M13 14l3 1.5M9.5 20l2-4"/>',
  bike:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8l4 8"/>',
  swim:'<path d="M2 17c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 11c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/>',
  combat:'<path d="M14.5 4.5l5 5M6 18l8-8M9 7l8 8M5 15l4 4"/>',
  lotus:'<path d="M12 20c-4 0-7-3-7-7 3 0 5 1 7 3 2-2 4-3 7-3 0 4-3 7-7 7zM12 16c-2-2-2-6 0-9 2 3 2 7 0 9z"/>',
  ball:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>',
  racket:'<circle cx="14" cy="9" r="5"/><path d="M10.5 12.5L4 19M12 7.5l4 3"/>',
  mountain:'<path d="M3 19l6.5-10 4.5 7 3-4 4 7z"/>',
  snow:'<path d="M4 17l16-5M12 4v16M7 7l10 10"/>',
  dance:'<circle cx="12" cy="5" r="2"/><path d="M12 7v6l-4 7M12 13l4 7M8 10h8"/>',
  bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'
};

function ic(n,z=16){return '<svg class="ic" width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(IC[n]||IC.bolt)+'</svg>'}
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

function showPage(id){
  document.querySelectorAll('main section').forEach(s=>s.classList.add('hidden'));
  let el=document.getElementById(id);
  if(el){
    el.classList.remove('hidden','page-in','page-sub');
    void el.offsetWidth;
    el.classList.add(/Form(Page)?$|^(reviewPage|missedPage|favoritesPage)$/.test(id)?'page-sub':'page-in');
  }
  if(id==='accountPage')loadAccountForm();
  render();
  if(id==='statsPage')renderStats();
  if(id==='physicalPage')renderPhysical();
  window.scrollTo({top:0,behavior:'smooth'});
}

function fillSportSelects(){
  const opts=SPORTS.map(s=>`<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join('');
  document.getElementById('sSport').innerHTML=opts;
  document.getElementById('cSport').innerHTML=opts;
  ['rSport','gSport'].forEach(id=>document.getElementById(id).innerHTML='<option value="">Tous sports / non précisé</option>'+opts);
  ['fav1','fav2','fav3'].forEach((id,i)=>{document.getElementById(id).innerHTML='<option value="">— Aucun —</option>'+opts;document.getElementById(id).value=favorites[i]||''});
}

function renderFavorites(){
  const wrap=document.getElementById('favoriteShortcuts');
  if(!wrap)return;
  wrap.innerHTML=[0,1,2].map(i=>favorites[i]?`<button class="favorite" onclick="quickAdd(${i})">${ic('star',14)} ${escapeHTML(favorites[i])}</button>`:`<button class="favorite empty-fav" onclick="showPage('favoritesPage')">+ Ajouter un favori</button>`).join('');
  document.getElementById('favoriteSportChoices').innerHTML=favorites.filter(Boolean).length?'<div class="small">Favoris : '+favorites.map((s,i)=>s?`<button type="button" class="favorite" style="display:inline-block;margin:5px 3px" onclick="chooseSport(${i})">${escapeHTML(s)}</button>`:'').join('')+'</div>':'';
}

function saveFavorites(){
  const values=['fav1','fav2','fav3'].map(id=>document.getElementById(id).value).filter(Boolean);
  if(new Set(values).size!==values.length){alert('Choisis trois sports différents.');return}
  favorites=values;put('athleteFavorites',favorites);fillSportSelects();renderFavorites();showPage('home');
}
function chooseSport(i){document.getElementById('sSport').value=favorites[i];if(typeof adaptFormBySport==='function')adaptFormBySport()}
function quickAdd(i){openForm();document.getElementById('sSport').value=favorites[i];if(typeof adaptFormBySport==='function')adaptFormBySport()}
function weekStart(){let d=parseDate(selectedDate);d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
function changeWeek(n){let d=weekStart();d.setDate(d.getDate()+n*7);selectedDate=localDate(d);render()}
function selectDay(date){selectedDate=date;render()}

function sessionDetails(s){
  if(s.club)return 'Séance en club • contenu prévu par le coach';
  return [
    s.warmup?'Échauffement : '+s.warmup:'',
    s.targetKm?'Distance prévue : '+s.targetKm+' km':'',
    s.targetPace?'Allure / vitesse cible : '+s.targetPace:'',
    s.sets?'Séries : '+s.sets:'',
    s.reps?'Répétitions : '+s.reps:'',
    s.effort?'Temps d’effort : '+s.effort:'',
    s.rest?'Repos : '+s.rest:'',
    s.setRest?'Repos entre séries : '+s.setRest:'',
    s.content||''
  ].filter(Boolean).join('\n');
}

function statusBadge(status){
  if(status==='done')return '<span class="status done">Faite</span>';
  if(status==='missed')return '<span class="status missed">Non réalisée</span>';
  return '<span class="status planned">À faire</span>';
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
    let statsLine=status==='done'?[s.actualDuration?s.actualDuration+' min':'',s.actualDistance?s.actualDistance+' km':'',s.actualPace||'',s.actualStats||'',s.feeling?'Ressenti '+s.feeling+'/10':''].filter(Boolean).join(' • '):'';
    return `<div class="card session ${status==='done'?'complete':''}" id="sess-${s.id}">
      <div class="session-top"><span class="tag">${sportIcon(s.sport)}${escapeHTML(s.sport)}</span>${statusBadge(status)}</div>
      <h3>${escapeHTML(s.name)}</h3>
      <div class="small">${escapeHTML(s.time||'Heure non définie')} • ${s.duration?s.duration+' min':'Durée non définie'} • ${escapeHTML(s.location||'Lieu non précisé')}</div>
      <p>${escapeHTML(sessionDetails(s)||'Aucun détail ajouté.')}</p>
      ${status==='done'?`<p class="green">${ic('check',14)} Séance terminée${statsLine?' • '+escapeHTML(statsLine):''}</p>`:''}
      ${status==='missed'?`<p class="status missed">Non réalisée : ${escapeHTML(s.missedReason||'Motif non précisé')}</p>${s.missedComment?'<p>'+escapeHTML(s.missedComment)+'</p>':''}`:''}
      <div class="session-actions">
        ${status!=='done'?`<button class="primary" onclick="completeSession(${s.id})">${ic('check',14)} Séance terminée</button>`:`<button class="secondary" onclick="completeSession(${s.id})">Modifier le bilan</button>`}
        ${status!=='missed'?`<button class="danger" onclick="markMissed(${s.id})">Non réalisée</button>`:''}
        <button class="secondary" onclick="editSession(${s.id})">Modifier</button>
        <button class="secondary" onclick="deleteSession(${s.id})">Supprimer</button>
      </div>
    </div>`;
  }).join(''):'<div class="card empty">Aucun entraînement prévu ce jour.<br>Profite-en pour te reposer ou ajoute une séance !</div>';

  let today=localDate(new Date());
  let upcoming=sessions.filter(s=>(s.status||(s.done?'done':'planned'))==='planned'&&s.date>=today).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  const next=upcoming[0];
  document.getElementById('homeNext').innerHTML=next?`<div class="home-next-card" role="button" tabindex="0" style="cursor:pointer" onclick="goToSession('${next.date}',${next.id})"><div class="session-top"><b>PROCHAINE SÉANCE</b><span class="tag">${sportIcon(next.sport)}${escapeHTML(next.sport)}</span></div><h3 style="margin:4px 0">${escapeHTML(next.name)}</h3><div class="small">${ic('calendar',14)} ${escapeHTML(parseDate(next.date).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))} • ${ic('clock',14)} ${escapeHTML(next.time||'Heure à définir')}</div>${next.location?`<div class="small">${ic('pin',14)} ${escapeHTML(next.location)}</div>`:''}</div>`:'<div class="empty">Aucune prochaine séance programmée.</div>';

  document.getElementById('historyList').innerHTML=sessions.filter(s=>['done','missed'].includes(s.status||(s.done?'done':'planned'))).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(s=>{
    let st=s.status||(s.done?'done':'planned');
    return `<div class="card"><b>${escapeHTML(s.name)}</b><p class="small">${escapeHTML(s.sport)} • ${s.date} • ${escapeHTML(s.location||'Lieu non précisé')}</p>${st==='missed'?'<span class="status missed">Non réalisée : '+escapeHTML(s.missedReason||'')+'</span>':'<span class="status done">Séance terminée</span>'}<p class="small">${st==='missed'?escapeHTML(s.missedComment||''):'Ressenti : '+(s.feeling||'—')+'/10'+(s.actualDistance?' • '+s.actualDistance+' km':'')+(s.actualPace?' • '+s.actualPace:'')+(s.actualStats?' • '+s.actualStats:'')}</p>${s.comment?'<p>'+escapeHTML(s.comment)+'</p>':''}</div>`;
  }).join('')||'<div class="card empty">Ton historique est encore vide.</div>';

  renderCompetitions();renderRecords();renderGoals();
  let nextComp=competitions.filter(c=>c.date>=today&&!c.done).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))[0];
  document.getElementById('homeCompetition').innerHTML=nextComp?`<div class="card"><div class="session-top"><span class="tag">${sportIcon(nextComp.sport)}${escapeHTML(nextComp.sport)}</span><span class="small">${escapeHTML(nextComp.date)}</span></div><h3 style="margin:6px 0 2px">${escapeHTML(nextComp.name)}</h3><p class="small">${escapeHTML(nextComp.time||'Heure à définir')} • ${escapeHTML(nextComp.place||'Lieu à définir')}</p></div>`:'<div class="card empty">Aucune compétition à venir.</div>';
  renderFavorites();
}

document.write('<script src="app2.js"><\/script><script src="app3.js"><\/script>');
