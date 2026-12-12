(function(){
  function ensureAudioReady(){
    try{
      const C=window.AudioContext||window.webkitAudioContext;
      if(!C)return null;
      if(!window.intervalAudio && typeof intervalAudio!=='undefined')intervalAudio=new C();
      const ctx=(typeof intervalAudio!=='undefined'&&intervalAudio)?intervalAudio:(window._mpAudio||(window._mpAudio=new C()));
      if(ctx && ctx.state==='suspended')ctx.resume().catch(()=>{});
      return ctx;
    }catch(e){return null}
  }
  document.addEventListener('pointerdown',ensureAudioReady,{passive:true});
  document.addEventListener('click',ensureAudioReady,{passive:true});

  const origPlaySnd=typeof playSnd==='function'?playSnd:null;
  window.playSnd=function(){
    ensureAudioReady();
    if(origPlaySnd)return origPlaySnd();
    if(typeof intervalBeep==='function')intervalBeep();
  };

  function applyPhaseVisual(){
    const card=E('intervalCard');
    const phaseEl=E('intervalPhase');
    if(!card||!phaseEl)return;
    card.classList.remove('phase-prep','phase-work','phase-rest');
    const txt=(phaseEl.textContent||'').toUpperCase();
    if(txt.includes('PRÉPARATION')||txt.includes('PREPARATION'))card.classList.add('phase-prep');
    else if(txt.includes('EFFORT'))card.classList.add('phase-work');
    else if(txt.includes('REPOS')||txt.includes('RÉCUPÉRATION')||txt.includes('RECUPERATION'))card.classList.add('phase-rest');
  }

  let swRunning=false;
  const origStartTimer=typeof startTimer==='function'?startTimer:null;
  const origStopTimer=typeof stopTimer==='function'?stopTimer:null;
  const origResetTimer=typeof resetTimer==='function'?resetTimer:null;

  function syncTimerControls(){
    const panel=E('stopwatchPanel');
    if(!panel||panel.dataset.v44Ready)return;
    panel.dataset.v44Ready='1';
    const clock=E('clock');
    if(clock){
      clock.insertAdjacentHTML('afterend',`
        <div style="display:flex;justify-content:center;margin:6px 0">
          <button type="button" class="secondary" id="swResetBtn" onclick="resetTimer()">Reset</button>
        </div>
        <button type="button" class="primary timer-main-btn" id="swMainBtn" onclick="toggleMainTimer()">Démarrer</button>
        <button type="button" class="timer-fs-sub" onclick="toggleFs('stopwatchPanel')">Plein écran</button>
      `);
    }
    const ivCard=E('intervalCard');
    if(ivCard && !E('ivMainBtn')){
      const ivClock=E('intervalClock');
      if(ivClock){
        ivClock.insertAdjacentHTML('afterend',`
          <div style="display:flex;justify-content:center;gap:8px;margin:6px 0">
            <button type="button" class="secondary" onclick="resetIntervals()">Reset</button>
          </div>
          <button type="button" class="primary timer-main-btn" id="ivMainBtn" onclick="toggleMainInterval()">Démarrer</button>
          <button type="button" class="timer-fs-sub" onclick="toggleFs('intervalCard')">Plein écran</button>
        `);
      }
    }
  }

  window.toggleMainTimer=function(){
    ensureAudioReady();
    if(!swRunning){
      swRunning=true;
      if(origStartTimer)origStartTimer();
      const b=E('swMainBtn');if(b)b.textContent='Pause';
    } else {
      swRunning=false;
      if(origStopTimer)origStopTimer();
      const b=E('swMainBtn');if(b)b.textContent='Démarrer';
    }
  };
  window.resetTimer=function(){
    swRunning=false;
    if(origResetTimer)origResetTimer();
    const b=E('swMainBtn');if(b)b.textContent='Démarrer';
  };

  window.toggleMainInterval=function(){
    ensureAudioReady();
    const b=E('ivMainBtn');
    if(!intervalRunning){
      if(typeof startIntervals==='function')startIntervals();
      if(b)b.textContent='Pause';
    } else {
      if(typeof pauseIntervals==='function')pauseIntervals();
      if(b)b.textContent='Démarrer';
    }
  };

  const origRenderIntervalState=typeof renderIntervalState==='function'?renderIntervalState:null;
  if(origRenderIntervalState){
    window.renderIntervalState=function(){
      origRenderIntervalState();
      applyPhaseVisual();
      const b=E('ivMainBtn');
      if(b)b.textContent=intervalRunning?'Pause':'Démarrer';
    };
  }

  function injectClocks(){
    if(!E('globalLiveClock')){
      document.body.insertAdjacentHTML('afterbegin','<div class="timer-top-bar"><span class="live-clock-badge" id="globalLiveClock"></span></div>');
    }
    const now=new Date();
    const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
    if(E('globalLiveClock'))E('globalLiveClock').textContent=hm;
  }
  injectClocks();
  syncTimerControls();
  setInterval(injectClocks,15000);

  let planningViewMode='week';
  let monthCursor=null;

  function ensurePlanningMonthControls(){
    const planning=E('planning');
    const weekHead=planning?planning.querySelector('.week-head'):null;
    if(!planning||!weekHead||E('viewModeBar'))return;
    weekHead.insertAdjacentHTML('beforebegin',`
      <div class="timer-mode" id="viewModeBar">
        <button type="button" id="btnViewWeek" class="active" onclick="setPlanningView('week')">Semaine</button>
        <button type="button" id="btnViewMonth" onclick="setPlanningView('month')">Mois</button>
      </div>
      <div id="monthViewContainer" class="hidden"></div>
    `);
  }

  window.setPlanningView=function(mode){
    planningViewMode=mode;
    const wBtn=E('btnViewWeek'),mBtn=E('btnViewMonth'),mBox=E('monthViewContainer'),wHead=document.querySelector('#planning .week-head'),wDays=E('weekDays');
    const isMonth=mode==='month';
    if(wBtn)wBtn.classList.toggle('active',!isMonth);
    if(mBtn)mBtn.classList.toggle('active',isMonth);
    if(wHead)wHead.classList.toggle('hidden',isMonth);
    if(wDays)wDays.classList.toggle('hidden',isMonth);
    if(mBox)mBox.classList.toggle('hidden',!isMonth);
    if(isMonth)renderMonthGrid();
  };

  window.shiftMonth=function(delta){
    const base=monthCursor||parseDate(selectedDate);
    monthCursor=new Date(base.getFullYear(),base.getMonth()+delta,1);
    renderMonthGrid();
  };

  function renderMonthGrid(){
    ensurePlanningMonthControls();
    const box=E('monthViewContainer');
    if(!box||planningViewMode!=='month')return;
    const base=monthCursor||parseDate(selectedDate);
    const y=base.getFullYear(),m=base.getMonth();
    const first=new Date(y,m,1);
    const last=new Date(y,m+1,0);
    const startOffset=(first.getDay()+6)%7;
    const label=first.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
    let cells='';
    ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].forEach(d=>{
      cells+=`<div class="month-dow">${d}</div>`;
    });
    for(let i=0;i<startOffset;i++){
      const prevD=new Date(y,m,1-(startOffset-i));
      const ds=localDate(prevD);
      cells+=`<button type="button" class="month-day muted" onclick="selectedDate='${ds}';monthCursor=new Date(${prevD.getFullYear()},${prevD.getMonth()},1);renderMonthGrid();render()"><span>${prevD.getDate()}</span></button>`;
    }
    for(let dayNum=1;dayNum<=last.getDate();dayNum++){
      const cur=new Date(y,m,dayNum);
      const ds=localDate(cur);
      const has=sessions.some(s=>s.date===ds);
      const sel=ds===selectedDate;
      cells+=`<button type="button" class="month-day ${has?'has-session':''} ${sel?'selected':''}" onclick="selectedDate='${ds}';renderMonthGrid();render()"><span>${dayNum}</span>${has?'<div class="dot"></div>':'<div style="height:8px"></div>'}</button>`;
    }
    const totalCells=startOffset+last.getDate();
    const trailing=(7-(totalCells%7))%7;
    for(let t=1;t<=trailing;t++){
      const nextD=new Date(y,m+1,t);
      const ds=localDate(nextD);
      cells+=`<button type="button" class="month-day muted" onclick="selectedDate='${ds}';monthCursor=new Date(${nextD.getFullYear()},${nextD.getMonth()},1);renderMonthGrid();render()"><span>${nextD.getDate()}</span></button>`;
    }
    box.innerHTML=`
      <div class="week-head">
        <button type="button" onclick="shiftMonth(-1)">‹</button>
        <b>${label}</b>
        <button type="button" onclick="shiftMonth(1)">›</button>
      </div>
      <div class="month-grid">${cells}</div>
    `;
  }

  function cleanHabitsCrosses(){
    const habPage=E('habitsPage');
    if(!habPage)return;
    habPage.querySelectorAll('button,span,div,td').forEach(el=>{
      const txt=(el.textContent||'').trim();
      if(txt==='×'||txt==='✕'||txt==='✖'){
        el.style.background='transparent';
        el.style.backgroundColor='transparent';
        el.style.border='none';
        el.style.boxShadow='none';
      }
    });
  }

  function cleanHome(){
    const home=E('home');
    if(!home)return;
    home.querySelectorAll('.quick-grid, .home-quick, [id*="quick"], [id*="Quick"], [id*="updateBanner"], [id*="UpdateBanner"]').forEach(el=>{
      if(el.id!=='favoriteShortcuts')el.remove();
    });
    home.querySelectorAll('button,a,div,span').forEach(el=>{
      const txt=(el.textContent||'').trim();
      if(/^\+\s*Séance$/i.test(txt)||/^Chrono$/i.test(txt)||/^Repas$/i.test(txt)||/^Notes$/i.test(txt)||/Nouvelle version disponible/i.test(txt)){
        const row=el.closest('.card, .row, [style*="display:flex"], [style*="grid"]');
        if(row && !row.id && !row.closest('#homeStructured'))row.remove();
        else if(!el.closest('#homeStructured') && !el.closest('header'))el.remove();
      }
    });
  }

  function renderHomeStructured(){
    cleanHome();
    cleanHabitsCrosses();
    ensurePlanningMonthControls();
    if(planningViewMode==='month')renderMonthGrid();

    const home=E('home');
    if(!home)return;

    let wrap=E('homeStructured');
    if(!wrap){
      wrap=document.createElement('div');
      wrap.id='homeStructured';
      wrap.className='home-stack';
      const nextCard=E('homeNext');
      if(nextCard)nextCard.insertAdjacentElement('afterend',wrap);
      else home.prepend(wrap);
    }

    const td=localDate(new Date());
    const todaySessions=sessions
      .filter(s=>s.date===td)
      .sort((a,b)=>(a.time||'').localeCompare(b.time||''));
    const doneTodayCount=todaySessions.filter(s=>(s.status||(s.done?'done':'planned'))==='done').length;
    const ratioLabel=`${doneTodayCount}/${todaySessions.length}`;

    const todayNotes=tasks
      .filter(t=>t.scope==='day'&&t.key===td)
      .sort((a,b)=>((a.done?1:0)-(b.done?1:0))||((b.star?1:0)-(a.star?1:0))||(a.id-b.id));

    const upcomingComps=competitions
      .filter(c=>c.date>=td&&!c.done)
      .sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))
      .slice(0,2);

    const compHtml=`<div class="card">
      <div class="home-section-head">
        <div class="home-section-title-group">
          <h3>${ic('trophy',15)} Prochaines compétitions</h3>
        </div>
        <button class="home-link" onclick="showPage('competitions')">Tout voir →</button>
      </div>
      ${upcomingComps.length?upcomingComps.map(c=>{
        const daysLeft=Math.round((parseDate(c.date)-parseDate(td))/864e5);
        return `<div class="home-item" style="cursor:pointer" onclick="showPage('competitions')">
          <div class="home-item-main">
            <div class="home-item-title">${sportIcon(c.sport)} ${escapeHTML(c.name)}</div>
            <div class="home-item-sub">${escapeHTML(c.date)}${c.place?' • '+escapeHTML(c.place):''}</div>
          </div>
          <span class="tag">${daysLeft===0?'Aujourd’hui':'J-'+daysLeft}</span>
        </div>`;
      }).join(''):'<div class="small">Aucune compétition à venir.</div>'}
    </div>`;

    const sessHtml=`<div class="card">
      <div class="home-section-head">
        <div class="home-section-title-group">
          <h3>${ic('calendar',15)} Entraînements du jour</h3>
          <span class="home-count-badge">${ratioLabel}</span>
        </div>
        <button class="home-link" onclick="selectedDate='${td}';showPage('planning')">Planning →</button>
      </div>
      ${todaySessions.length?todaySessions.map(s=>{
        const st=s.status||(s.done?'done':'planned');
        return `<div class="home-item" style="cursor:pointer" onclick="goToSession('${s.date}',${s.id})">
          <div class="home-item-main">
            <div class="home-item-title">${sportIcon(s.sport)} ${escapeHTML(s.name)}</div>
            <div class="home-item-sub">${escapeHTML(s.sport)}${s.time?' • '+escapeHTML(s.time):''}</div>
          </div>
          ${statusBadge(st)}
        </div>`;
      }).join(''):'<div class="small">Aucun entraînement aujourd’hui.</div>'}
    </div>`;

    const notesHtml=`<div class="card">
      <div class="home-section-head">
        <div class="home-section-title-group">
          <h3>${ic('note',15)} Notes du jour</h3>
        </div>
        <button class="home-link" onclick="noteTab='today';showPage('notesPage')">Ouvrir Notes →</button>
      </div>
      ${todayNotes.length?todayNotes.map(t=>`<div class="home-task">
        <button class="chk" onclick="event.stopPropagation();taskTog(${t.id})" aria-label="Cocher la tâche">${t.done?'✓':''}</button>
        <span class="tt ${t.done?'done':''}" style="cursor:pointer" onclick="noteTab='today';showPage('notesPage')">${escapeHTML(t.text)}</span>
      </div>`).join(''):'<div class="small">Aucune note pour aujourd’hui.</div>'}
    </div>`;

    wrap.innerHTML=compHtml+sessHtml+notesHtml;

    const oldCompTitle=[...home.querySelectorAll('h2')].find(h=>/prochaine compétition/i.test(h.textContent));
    if(oldCompTitle)oldCompTitle.classList.add('hidden');
    if(E('homeCompetition'))E('homeCompetition').classList.add('hidden');
  }

  window.renderHomeStructured=renderHomeStructured;
  const origRender=render;
  render=function(){
    origRender();
    renderHomeStructured();
  };

  function ensureSportAdaptiveFields(){
    const detail=E('detailFields');
    if(detail && !E('enduranceFields')){
      const wrap=document.createElement('div');
      wrap.id='enduranceFields';
      wrap.className='hidden';
      wrap.innerHTML=`
        <div class="form-row">
          <div><label>Distance prévue (km)</label><input type="number" step="0.01" min="0" id="sTargetKm" placeholder="Ex : 10"></div>
          <div><label>Allure / vitesse cible</label><input id="sTargetPace" placeholder="Ex : 4:30 / km ou 28 km/h"></div>
        </div>
      `;
      const contentInput=E('sContent');
      if(contentInput)contentInput.insertAdjacentElement('beforebegin',wrap);
    }

    const reviewCard=document.querySelector('#reviewPage .card');
    if(reviewCard && !E('extraReviewFields')){
      const div=document.createElement('div');
      div.id='extraReviewFields';
      div.innerHTML=`
        <div class="form-row">
          <div><label>Allure / vitesse / rythme</label><input id="actualPace" placeholder="Ex : 4:25 / km ou 29 km/h"></div>
          <div><label>Stats / repères de fin de séance</label><input id="actualStats" placeholder="Ex : FC moy 158, D+ 240m, rounds..."></div>
        </div>
      `;
      const commentEl=E('reviewComment');
      if(commentEl)commentEl.insertAdjacentElement('beforebegin',div);
    }
  }

  function adaptFormBySport(){
    ensureSportAdaptiveFields();
    if(E('clubSession') && E('clubSession').checked){
      E('detailFields').classList.add('hidden');
      return;
    }
    E('detailFields').classList.remove('hidden');
    const sport=E('sSport')?E('sSport').value:'';
    const cat=sportCategory(sport);
    const endu=E('enduranceFields');
    const setsInput=E('sSets'),repsInput=E('sReps'),setRestInput=E('sSetRest');
    const setsBox=setsInput?setsInput.closest('div'):null;
    const repsBox=repsInput?repsInput.closest('div'):null;
    const setRestBox=setRestInput?setRestInput.parentElement:null;

    if(endu)endu.classList.toggle('hidden',cat!=='endurance');

    if(cat==='endurance'){
      if(setsBox)setsBox.classList.add('hidden');
      if(repsBox)repsBox.classList.add('hidden');
      if(setRestBox)setRestBox.classList.add('hidden');
    } else if(cat==='gym'){
      if(setsBox)setsBox.classList.remove('hidden');
      if(repsBox)repsBox.classList.remove('hidden');
      if(setRestBox)setRestBox.classList.remove('hidden');
    } else {
      if(setsBox)setsBox.classList.add('hidden');
      if(repsBox)repsBox.classList.add('hidden');
      if(setRestBox)setRestBox.classList.add('hidden');
    }
  }

  function adaptReviewBySport(sport){
    ensureSportAdaptiveFields();
    const cat=sportCategory(sport);
    const distWrap=E('distanceWrap');
    if(distWrap)distWrap.classList.toggle('hidden',!(cat==='endurance'||usesDistance(sport)));
    const paceInput=E('actualPace');
    if(paceInput){
      paceInput.placeholder=cat==='endurance'?'Ex : 4:30 / km ou 28 km/h':'Ex : intensité / rythme / score';
    }
  }

  window.adaptFormBySport=adaptFormBySport;
  window.adaptReviewBySport=adaptReviewBySport;
  ensureSportAdaptiveFields();
  if(E('sSport'))E('sSport').addEventListener('change',adaptFormBySport);

  let pastPromptDismissed=false;
  function checkPastPlannedSessions(){
    if(pastPromptDismissed)return;
    const td=localDate(new Date());
    const past=sessions.filter(s=>(s.status||(s.done?'done':'planned'))==='planned'&&s.date&&s.date<td);
    if(!past.length)return;

    let modal=E('pastSessionsModal');
    if(!modal){
      modal=document.createElement('div');
      modal.id='pastSessionsModal';
      modal.className='modal-backdrop';
      document.body.appendChild(modal);
    }
    modal.classList.remove('hidden');
    modal.innerHTML=`<div class="modal-card">
      <div class="competition-date">SÉANCES PASSÉES</div>
      <h3 style="margin-top:0">As-tu réalisé ces séances ?</h3>
      <p class="small">Choisis pour chaque séance passée, ou touche « Passer » pour la marquer faite par défaut (modifiable ensuite).</p>
      <div>
        ${past.map(s=>`<div class="card" style="margin:8px 0;padding:10px">
          <b>${sportIcon(s.sport)} ${escapeHTML(s.name)}</b>
          <div class="small">${escapeHTML(s.date)} • ${escapeHTML(s.sport)}</div>
          <div class="session-actions" style="margin-top:8px">
            <button class="primary" onclick="setPastSessionStatus(${s.id},'done')">Faite</button>
            <button class="danger" onclick="setPastSessionStatus(${s.id},'missed')">Non réalisée</button>
          </div>
        </div>`).join('')}
      </div>
      <button class="secondary full" onclick="passPastSessionsAsDone()">Passer (marquer faite par défaut)</button>
    </div>`;
  }

  window.setPastSessionStatus=function(id,st){
    const s=sessions.find(x=>x.id===id);
    if(!s)return;
    if(st==='done'){
      s.status='done';s.done=true;
      delete s.missedReason;delete s.missedComment;
      save();render();checkPastPlannedSessions();
    } else {
      const m=E('pastSessionsModal');
      if(m)m.classList.add('hidden');
      markMissed(id);
    }
  };

  window.passPastSessionsAsDone=function(){
    const td=localDate(new Date());
    sessions.forEach(s=>{
      if((s.status||(s.done?'done':'planned'))==='planned'&&s.date&&s.date<td){
        s.status='done';s.done=true;
        delete s.missedReason;delete s.missedComment;
      }
    });
    pastPromptDismissed=true;
    save();
    const m=E('pastSessionsModal');
    if(m)m.classList.add('hidden');
    render();
  };

  renderHomeStructured();
  setTimeout(checkPastPlannedSessions,600);
})();
