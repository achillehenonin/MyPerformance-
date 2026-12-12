(function(){
  function injectClocks(){
    if(!E('swNow')){
      document.body.insertAdjacentHTML('beforeend','<div class="timer-top-bar hidden" id="swNowWrap"><span class="live-clock-badge" id="swNow"></span></div>');
    }
    const timerActive=!E('timerPage')||!E('timerPage').classList.contains('hidden');
    const wrap=E('swNowWrap');
    if(wrap)wrap.classList.toggle('hidden',!timerActive);
    const now=new Date();
    const hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
    if(E('swNow'))E('swNow').textContent=hm;
  }
  injectClocks();
  setInterval(injectClocks,15000);

  function cleanHome(){
    const home=E('home');
    if(!home)return;
    home.querySelectorAll('.quick-grid, .home-quick, .quick-bar, [id*="quick"], [id*="Quick"]').forEach(el=>{
      if(el.id!=='favoriteShortcuts')el.remove();
    });
    home.querySelectorAll('svg').forEach(svg=>{
      if(!svg.closest('header') && !svg.closest('#splash') && !svg.classList.contains('ic')){
        const box=svg.closest('.card, .banner, .hero');
        if(box)box.remove();
        else svg.remove();
      }
    });
    document.querySelectorAll('#updateBanner,.update-banner,[id*="updateBanner"],[id*="UpdateBanner"]').forEach(el=>el.remove());
  }

  function renderHomeStructured(){
    cleanHome();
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

    const todayNotes=tasks
      .filter(t=>t.scope==='day'&&t.key===td)
      .sort((a,b)=>((a.done?1:0)-(b.done?1:0))||((b.star?1:0)-(a.star?1:0))||(a.id-b.id));

    const upcomingComps=competitions
      .filter(c=>c.date>=td&&!c.done)
      .sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))
      .slice(0,2);

    const compHtml=`<div class="card">
      <div class="home-section-head">
        <h3>${ic('trophy',15)} Prochaines compétitions</h3>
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
        <h3>${ic('calendar',15)} Entraînements du jour</h3>
        <button class="home-link" onclick="selectedDate='${td}';showPage('planning')">Planning →</button>
      </div>
      ${todaySessions.length?todaySessions.map(s=>{
        const st=s.status||(s.done?'done':'planned');
        const info=[
          escapeHTML(s.sport),
          s.time?escapeHTML(s.time):'',
          s.actualDistance?(s.actualDistance+' km'):(s.targetKm?(s.targetKm+' km'):''),
          s.actualPace?escapeHTML(s.actualPace):(s.targetPace?escapeHTML(s.targetPace):'')
        ].filter(Boolean).join(' • ');
        return `<div class="home-item" style="cursor:pointer" onclick="goToSession('${s.date}',${s.id})">
          <div class="home-item-main">
            <div class="home-item-title">${sportIcon(s.sport)} ${escapeHTML(s.name)}</div>
            <div class="home-item-sub">${info}</div>
          </div>
          ${statusBadge(st)}
        </div>`;
      }).join(''):'<div class="small">Aucun entraînement aujourd’hui.</div>'}
    </div>`;

    const notesHtml=`<div class="card">
      <div class="home-section-head">
        <h3>${ic('note',15)} Notes du jour</h3>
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
    injectClocks();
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
    const showGym=cat==='gym';
    if(setsBox)setsBox.classList.toggle('hidden',!showGym);
    if(repsBox)repsBox.classList.toggle('hidden',!showGym);
    if(setRestBox)setRestBox.classList.toggle('hidden',!showGym);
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
