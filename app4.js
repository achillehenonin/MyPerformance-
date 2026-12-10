Object.assign(IC,{nut:'<path d="M12 8c-3-3-8-1-8 4 0 5 3 8 5 8 1.5 0 2-.7 3-.7s1.5.7 3 .7c2 0 5-3 5-8 0-5-5-7-8-4zM12 8c0-2 1-3.5 3-4.5"/>',book:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/>'});
document.querySelectorAll('[data-ic="nut"],[data-ic="book"]').forEach(e=>{e.innerHTML=ic(e.dataset.ic,e.classList.contains('tile-icon')?28:18)});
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
let habMiss=readObjectStore('athleteHabitMiss',{});
function renderHabits(){let d0=parseDate(habDate),y=d0.getFullYear(),m=d0.getMonth(),N=new Date(y,m+1,0).getDate(),now=new Date(),today=localDate(now),key=d=>localDate(new Date(y,m,d));
E('habMonthLabel').textContent=d0.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
let head='<tr><th class="hn"></th>'+Array.from({length:N},(_,i)=>`<th class="${key(i+1)===today?'td':''}">${i+1}</th>`).join('')+'</tr>';
let rows=habits.map(h=>'<tr><td class="hn"><button onclick="habDel('+h.id+')" aria-label="Supprimer">×</button><span>'+escapeHTML(h.name)+'</span></td>'+Array.from({length:N},(_,i)=>{let k=key(i+1),on=(habLog[k]||[]).includes(h.id),no=(habMiss[k]||[]).includes(h.id);return `<td class="hc ${on?'y':no?'n':''}" onclick="habCell(${h.id},'${k}')">${on?'✓':no?'✗':''}</td>`}).join('')+'</tr>').join('');
E('habTable').innerHTML=habits.length?head+rows:'';E('habEmpty').classList.toggle('hidden',habits.length>0);
let max=Math.max(habits.length,1),cur=y===now.getFullYear()&&m===now.getMonth(),last=cur?now.getDate():(new Date(y,m,1)>now?0:N),pts=[];
for(let i=1;i<=last;i++)pts.push((habLog[key(i)]||[]).filter(id=>habits.some(h=>h.id===id)).length);
let X=i=>24+(i-1)*(300/Math.max(N-1,1)),Y=v=>120-v/max*100,tot=pts.reduce((a,b)=>a+b,0);
E('habChart').innerHTML=habits.length?'<svg viewBox="0 0 340 150" width="100%" role="img" aria-label="Objectifs réalisés par jour">'+[0,.5,1].map(f=>`<line x1="24" x2="324" y1="${Y(max*f)}" y2="${Y(max*f)}" stroke="#1B3158" stroke-dasharray="3 3"/><text x="20" y="${Y(max*f)+3}" text-anchor="end" font-size="9" fill="#8E9DB5">${Math.round(max*f)}</text>`).join('')+(pts.length?`<polyline fill="none" stroke="#FFB000" stroke-width="2" points="${pts.map((v,i)=>X(i+1)+','+Y(v)).join(' ')}"/>`+pts.map((v,i)=>`<circle cx="${X(i+1)}" cy="${Y(v)}" r="3" fill="#FFB000"/>`).join(''):'')+[1,5,10,15,20,25,N].filter((v,i,a)=>a.indexOf(v)===i&&v<=N).map(d=>`<text x="${X(d)}" y="141" text-anchor="middle" font-size="9" fill="#8E9DB5">${d}</text>`).join('')+'</svg><p class="small">'+tot+' objectifs réalisés sur '+last+' jours'+(last?' · moyenne '+(tot/last).toFixed(1)+' par jour':'')+'</p>':'<p class="small">Ajoute des objectifs pour voir le graphique.</p>'}
function habMonth(n){let d=parseDate(habDate);d.setDate(1);d.setMonth(d.getMonth()+n);habDate=localDate(d);renderHabits()}
function habCell(id,k){let a=habLog[k]||[],b=habMiss[k]||[];if(a.includes(id)){habLog[k]=a.filter(x=>x!==id);habMiss[k]=b.concat(id)}else if(b.includes(id))habMiss[k]=b.filter(x=>x!==id);else habLog[k]=a.concat(id);put('athleteHabitLog',habLog);put('athleteHabitMiss',habMiss);renderHabits()}
function habAdd(){let n=E('habName').value.trim();if(!n)return;habits.push({id:Date.now(),name:n});put('athleteHabits',habits);E('habName').value='';renderHabits()}
function habDel(id){if(!confirm('Supprimer cet objectif ?'))return;habits=habits.filter(h=>h.id!==id);put('athleteHabits',habits);renderHabits()}
{const sp=showPage;showPage=function(id){sp(id);if(id==='nutritionPage')renderNutrition();if(id==='journalDaily')renderJournal();if(id==='habitsPage')renderHabits();if(id==='timerPage'&&E('sndSel'))E('sndSel').value=localStorage.getItem('athleteSound')||'bell';
if(id==='journalDaily'||id==='habitsPage'){let el=E(id);el.classList.remove('page-in');el.classList.add('page-sub')}}}
document.write('<script src="app5.js"><\/script>');
