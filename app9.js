(function(){
  const APP_V='4.3';
  let timerRunning=false;

  function applyTimerLayout(){
    const swPanel=E('stopwatchPanel');
    const clockEl=E('clock');
    if(swPanel && clockEl && !E('swBox')){
      const box=document.createElement('div');
      box.id='swBox';
      box.className='clock-box-grey';
      clockEl.parentNode.insertBefore(box,clockEl);
      box.appendChild(clockEl);
    }

    const ivCard=E('intervalCard');
    const ivClock=E('intervalClock');
    if(ivCard && ivClock && !E('ivBox')){
      const box=document.createElement('div');
      box.id='ivBox';
      box.className='clock-box-grey';
      const phaseEl=E('intervalPhase');
      const progEl=E('intervalProgress');
      ivClock.parentNode.insertBefore(box,ivClock);
      if(phaseEl)box.appendChild(phaseEl);
      box.appendChild(ivClock);
      if(progEl)box.appendChild(progEl);
    }

    if(swPanel && !E('swControlsV43')){
      const startBtn=[...swPanel.querySelectorAll('button')].find(b=>/démarrer|start/i.test(b.textContent));
      const stopBtn=[...swPanel.querySelectorAll('button')].find(b=>/pause|stop|arrêter/i.test(b.textContent));
      const resetBtn=[...swPanel.querySelectorAll('button')].find(b=>/reset|réinitialiser/i.test(b.textContent));
      const fsBtn=swPanel.querySelector('.fsopen');

      const ctrls=document.createElement('div');
      ctrls.id='swControlsV43';
      ctrls.style.display='flex';
      ctrls.style.flexDirection='column';
      ctrls.style.alignItems='center';

      if(resetBtn){
        resetBtn.className='secondary full';
        resetBtn.textContent='Reset';
        ctrls.appendChild(resetBtn);
      }

      const mainToggle=document.createElement('button');
      mainToggle.type='button';
      mainToggle.id='swMainToggle';
      mainToggle.className='primary btn-start-big';
      mainToggle.textContent='Démarrer';
      mainToggle.onclick=function(){
        if(!timerRunning){
          if(typeof startTimer==='function')startTimer();
          timerRunning=true;
          mainToggle.textContent='Pause';
        } else {
          if(typeof stopTimer==='function')stopTimer();
          timerRunning=false;
          mainToggle.textContent='Démarrer';
        }
      };
      ctrls.appendChild(mainToggle);

      if(startBtn)startBtn.classList.add('hidden');
      if(stopBtn)stopBtn.classList.add('hidden');

      if(fsBtn){
        fsBtn.className='btn-fs-small fsopen';
        fsBtn.textContent='Plein écran';
        ctrls.appendChild(fsBtn);
      }

      const swBox=E('swBox');
      if(swBox)swBox.insertAdjacentElement('afterend',ctrls);
      else swPanel.appendChild(ctrls);
    }

    if(ivCard && !E('ivControlsV43')){
      const ivStart=[...ivCard.querySelectorAll('button')].find(b=>/démarrer|start/i.test(b.textContent));
      const ivPause=[...ivCard.querySelectorAll('button')].find(b=>/pause/i.test(b.textContent));
      const ivReset=[...ivCard.querySelectorAll('button')].find(b=>/reset|réinitialiser/i.test(b.textContent));
      const ivFs=ivCard.querySelector('.fsopen');

      const ivCtrls=document.createElement('div');
      ivCtrls.id='ivControlsV43';
      ivCtrls.style.display='flex';
      ivCtrls.style.flexDirection='column';
      ivCtrls.style.alignItems='center';

      if(ivReset){
        ivReset.className='secondary full';
        ivReset.textContent='Reset';
        ivCtrls.appendChild(ivReset);
      }

      const ivToggle=document.createElement('button');
      ivToggle.type='button';
      ivToggle.id='ivMainToggle';
      ivToggle.className='primary btn-start-big';
      ivToggle.textContent='Démarrer';
      ivToggle.onclick=function(){
        if(!intervalRunning){
          if(typeof startIntervals==='function')startIntervals();
          ivToggle.textContent='Pause';
        } else {
          if(typeof pauseIntervals==='function')pauseIntervals();
          ivToggle.textContent='Démarrer';
        }
      };
      ivCtrls.appendChild(ivToggle);

      if(ivStart)ivStart.classList.add('hidden');
      if(ivPause)ivPause.classList.add('hidden');

      if(ivFs){
        ivFs.className='btn-fs-small fsopen';
        ivFs.textContent='Plein écran';
        ivCtrls.appendChild(ivFs);
      }

      const ivBox=E('ivBox');
      if(ivBox)ivBox.insertAdjacentElement('afterend',ivCtrls);
    }
  }

  function updatePhaseColors(){
    const ivBox=E('ivBox');
    const phaseEl=E('intervalPhase');
    if(!ivBox||!phaseEl)return;
    const txt=(phaseEl.textContent||'').toUpperCase();
    ivBox.classList.remove('phase-prep','phase-work','phase-rest');
    if(txt.includes('PRÉPARATION')||txt.includes('PREPARATION')){
      ivBox.classList.add('phase-prep');
    } else if(txt.includes('EFFORT')||txt.includes('EXERCICE')){
      ivBox.classList.add('phase-work');
    } else if(txt.includes('REPOS')||txt.includes('RÉCUPÉRATION')){
      ivBox.classList.add('phase-rest');
    }
    const ivToggle=E('ivMainToggle');
    if(ivToggle)ivToggle.textContent=intervalRunning?'Pause':'Démarrer';
  }

  const origRenderIv=typeof renderIntervalState==='function'?renderIntervalState:null;
  if(origRenderIv){
    renderIntervalState=function(){
      origRenderIv();
      applyTimerLayout();
      updatePhaseColors();
    };
  }

  const origReset=typeof resetTimer==='function'?resetTimer:null;
  if(origReset){
    resetTimer=function(){
      origReset();
      timerRunning=false;
      const t=E('swMainToggle');
      if(t)t.textContent='Démarrer';
    };
  }

  if('wakeLock' in navigator){
    document.addEventListener('visibilitychange',async()=>{
      if(document.visibilityState==='visible'&&(timerRunning||intervalRunning)){
        try{await navigator.wakeLock.request('screen')}catch(e){}
      }
    });
  }

  applyTimerLayout();
  updatePhaseColors();
  setInterval(()=>{
    applyTimerLayout();
    updatePhaseColors();
    document.querySelectorAll('#updateBanner,.update-banner,[id*="updateBanner"]').forEach(n=>n.remove());
  },500);
  window._MYPERF_V=APP_V;
})();
