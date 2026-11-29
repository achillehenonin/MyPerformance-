Object.assign(IC,{nut:'<path d="M12 8c-3-3-8-1-8 4 0 5 3 8 5 8 1.5 0 2-.7 3-.7s1.5.7 3 .7c2 0 5-3 5-8 0-5-5-7-8-4zM12 8c0-2 1-3.5 3-4.5"/>',book:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/>'});
document.querySelectorAll('[data-ic]').forEach(e=>{if(!e.innerHTML.trim())e.innerHTML=ic(e.dataset.ic,e.classList.contains('tile-icon')?28:18)});
const E=id=>document.getElementById(id),DN=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'],MEALS=['Petit-déjeuner','Déjeuner','Collation','Dîner'];
let nutri=readStore('athleteNutrition',[]),nutDate=localDate(new Date()),nutOpen=false;
let jrn=readObjectStore('athleteJournal',{}),jrnDate=localDate(new Date());
let habits=readStore('athleteHabits',[]),habLog=readObjectStore('athleteHabitLog',{}),habDate=localDate(new Date());
function mon(ds){let d=parseDate(ds);d.setDate(d.getDate()-(d.getDay()+6)%7);return d}
function shift(ds,n){let d=parseDate(ds);d.setDate(d.getDate()+n*7);return localDate(d)}
function dayLabel(ds){return parseDate(ds).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}
function weekLabel(ds,id){let s=mon(ds),e=new Date(s);e.setDate(e.getDate()+6);let f={day:'numeric',month:'short'};E(id).textContent=s.toLocaleDateString('fr-FR',f)+' – '+e.toLocaleDateString('fr-FR',f)}
function weekBar(ds,id,label,fn,has){weekLabel(ds,label);let s=mon(ds);E(id).innerHTML=DN.map((n,i)=>{let d=new Date(s);d.setDate(d.getDate()+i);let k=localDate(d);return `<button class="day ${k===ds?'selected':''}" onclick="${fn}('${k}')"><span>${n}</span><strong>${d.getDate()}</strong>${has(k)?'<div class="dot"></div>':'<div style="height:12px"></div>'}</button>`}).join('')}
function renderNutrition(){weekBar(nutDate,'nutDays','nutWeekLabel','nutSel',k=>nutri.some(x=>x.date===k));E('nutTitle').textContent=dayLabel(nutDate);E('nutForm').classList.toggle('hidden',!nutOpen);
let l=nutri.filter(x=>x.date===nutDate),g=l.reduce((a,x)=>a+x.grams,0),k=l.reduce((a,x)=>a+(x.kcal||0),0);
E('nutTotal').innerHTML=l.length?`<div class="card"><b>Total du jour</b><p class="small">${g} g${k?' · '+k+' kcal':''}</p></div>`:'';
E('nutList').innerHTML=MEALS.map(m=>{let r=l.filter(x=>x.meal===m);return r.length?`<h3>${m}</h3>`+r.map(x=>`<div class="card"><div class="session-top"><b>${escapeHTML(x.food)}</b><button class="danger" onclick="nutDel(${x.id})">Supprimer</button></div><p class="small">${x.grams} g${x.kcal?' · '+x.kcal+' kcal':''}</p></div>`).join(''):''}).join('')||'<div class="card empty">Aucun repas ce jour.<br>Touche « + Ajouter » pour noter ce que tu as mangé.</div>'}
function nutSel(k){nutDate=k;renderNutrition()}
function nutWeek(n){nutDate=shift(nutDate,n);renderNutrition()}
function nutToggle(){nutOpen=!nutOpen;renderNutrition()}
function nutSave(){let f=E('nutFood').value.trim(),g=Number(E('nutGrams').value);if(!f||!(g>0)){alert('Indique un aliment et une quantité en grammes.');return}
nutri.push({id:Date.now(),date:nutDate,meal:E('nutMeal').value,food:f,grams:g,kcal:Number(E('nutKcal').value)||0});put('athleteNutrition',nutri);['nutFood','nutGrams','nutKcal'].forEach(i=>E(i).value='');renderNutrition()}
function nutDel(id){nutri=nutri.filter(x=>x.id!==id);put('athleteNutrition',nutri);renderNutrition()}
function renderJournal(){weekBar(jrnDate,'jrnDays','jrnWeekLabel','jrnSel',k=>jrn[k]);E('jrnTitle').textContent=dayLabel(jrnDate);E('jrnText').value=jrn[jrnDate]||'';E('jrnSaved').textContent='Enregistré automatiquement.'}
function jrnSel(k){jrnDate=k;renderJournal()}
function jrnWeek(n){jrnDate=shift(jrnDate,n);renderJournal()}
function jrnSave(){jrn[jrnDate]=E('jrnText').value;if(!jrn[jrnDate])delete jrn[jrnDate];put('athleteJournal',jrn);E('jrnSaved').textContent='Enregistré.'}
function renderHabits(){weekLabel(habDate,'habWeekLabel');let s=mon(habDate),today=localDate(new Date());
E('habList').innerHTML=habits.length?habits.map(h=>{let n=0,c=DN.map((nm,i)=>{let d=new Date(s);d.setDate(d.getDate()+i);let k=localDate(d),on=(habLog[k]||[]).includes(h.id);if(on)n++;return `<button class="day ${on?'selected':''}" style="${k===today?'outline:1px solid var(--ac)':''}" onclick="habTog(${h.id},'${k}')"><span>${nm}</span><strong>${d.getDate()}</strong></button>`}).join('');
return `<div class="card"><div class="session-top"><b>${escapeHTML(h.name)}</b><span class="tag">${n}/7</span></div><div class="week" style="margin:12px 0 8px">${c}</div><button class="danger" onclick="habDel(${h.id})">Supprimer</button></div>`}).join(''):'<div class="card empty">Aucun objectif pour l’instant.<br>Ajoute ton premier objectif ci-dessous.</div>'}
function habWeek(n){habDate=shift(habDate,n);renderHabits()}
function habTog(id,k){let a=habLog[k]||[];habLog[k]=a.includes(id)?a.filter(x=>x!==id):a.concat(id);put('athleteHabitLog',habLog);renderHabits()}
function habAdd(){let n=E('habName').value.trim();if(!n)return;habits.push({id:Date.now(),name:n});put('athleteHabits',habits);E('habName').value='';renderHabits()}
function habDel(id){if(!confirm('Supprimer cet objectif ?'))return;habits=habits.filter(h=>h.id!==id);put('athleteHabits',habits);renderHabits()}
{const sp=showPage;showPage=function(id){sp(id);if(id==='nutritionPage')renderNutrition();if(id==='journalDaily')renderJournal();if(id==='habitsPage')renderHabits();
if(id==='journalDaily'||id==='habitsPage'){let el=E(id);el.classList.remove('page-in');el.classList.add('page-sub')}}}
