E('statsPage').insertAdjacentHTML('beforeend','<div id="statsExtra"></div>');
const isDone=x=>(x.status||(x.done?'done':'planned'))==='done';
function barSvg(v,lab){let M=Math.max(...v,1);return '<svg viewBox="0 0 340 130" width="100%">'+v.map((n,i)=>{let h=n/M*80,x=14+i*40;return `<rect x="${x}" y="${100-h}" width="26" height="${h}" rx="4" fill="#FFB000"/><text x="${x+13}" y="${94-h}" text-anchor="middle" font-size="10" fill="#fff">${n?+n.toFixed(1):''}</text><text x="${x+13}" y="118" text-anchor="middle" font-size="9" fill="#8E9DB5">${lab[i]}</text>`}).join('')+'</svg>'}
function statsExtra(){let t=mon(localDate(new Date())),W=[],L=[];for(let i=7;i>=0;i--){let a=new Date(t);a.setDate(a.getDate()-i*7);let b=new Date(a);b.setDate(b.getDate()+7);W.push([localDate(a),localDate(b)]);L.push(a.getDate()+'/'+(a.getMonth()+1))}
let ses=sessions.filter(isDone),w8=W.map(([a,b])=>ses.filter(x=>x.date>=a&&x.date<b)),cnt=w8.map(l=>l.length),mn=w8.map(l=>l.reduce((s,x)=>s+(Number(x.actualDuration||x.duration)||0),0)),
fe=w8.map(l=>{let f=l.map(x=>Number(x.feeling)).filter(Boolean);return f.length?f.reduce((a,b)=>a+b,0)/f.length:0}),by={};ses.filter(x=>x.date>=W[0][0]).forEach(x=>by[x.sport]=(by[x.sport]||0)+1);
let top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,6),mx=top.length?top[0][1]:1;
E('statsExtra').innerHTML='<h3>Séances par semaine</h3><div class="card">'+barSvg(cnt,L)+'</div><h3>Minutes par semaine</h3><div class="card">'+barSvg(mn,L)+'</div><h3>Ressenti moyen (sur 10)</h3><div class="card">'+barSvg(fe,L)+'</div><h3>Sports des 8 dernières semaines</h3><div class="card">'+(top.length?top.map(([s,n])=>`<div class="bar-row"><span>${escapeHTML(s)}</span><div><i style="width:${n/mx*100}%"></i></div><b>${n}</b></div>`).join(''):'<p class="small">Aucune séance terminée sur cette période.</p>')+'</div>'}
{const rs=renderStats;renderStats=function(){rs();statsExtra()}}
let prs={};try{prs=JSON.parse(localStorage.getItem('athletePR')||'{}')||{}}catch(e){}
function wkFinish(){if(!confirm('Terminer la séance ?'))return;let s=sessions.find(x=>x.id===wk.id);if(!s)return;clearInterval(wkTimer);s.workout=wk.ex.map(x=>({name:x.name,sets:x.sets.filter(y=>y.done||y.kg||y.reps)})).filter(x=>x.sets.length);let news=[];
s.workout.forEach(x=>{let k=x.name.trim().toLowerCase(),b=null;x.sets.filter(y=>y.done&&Number(y.kg)>0&&Number(y.reps)>0).forEach(y=>{let e=Number(y.kg)*(1+Number(y.reps)/30);if(!b||e>b.e)b={e,kg:Number(y.kg),reps:Number(y.reps)}});if(!b)return;let p=prs[k];
if(p&&b.e>p.e+.01){news.push(x.name+' : '+b.kg+' kg × '+b.reps);records.push({id:Date.now()+news.length,name:x.name+' — '+b.kg+' kg × '+b.reps,sport:s.sport||'',place:s.location||'',date:s.date,details:'Record battu pendant une séance (avant : '+p.kg+' kg × '+p.reps+')'})}if(!p||b.e>p.e)prs[k]={e:b.e,kg:b.kg,reps:b.reps}});
put('athletePR',prs);if(news.length)saveRecordsStore();let mins=Math.max(1,Math.round((Date.now()-wk.start)/60000));save();wk=null;put('athleteWorkout',null);completeSession(s.id);let d=E('actualDuration');if(d)d.value=mins;if(news.length)setTimeout(()=>alert('Nouveau record !\n'+news.join('\n')),300)}
E('habChart').insertAdjacentHTML('afterend','<div class="card" id="habStats"></div>');
function habStats(){let td=new Date(),f=localDate,ok=(h,k)=>(habLog[k]||[]).includes(h.id);
E('habStats').innerHTML=habits.length?'<b>Séries et réussite</b>'+habits.map(h=>{let d=new Date(td);if(!ok(h,f(d)))d.setDate(d.getDate()-1);let n=0;while(ok(h,f(d))&&n<400){n++;d.setDate(d.getDate()-1)}
let d0=parseDate(habDate),y=d0.getFullYear(),m=d0.getMonth(),cur=y===td.getFullYear()&&m===td.getMonth(),last=cur?td.getDate():new Date(y,m+1,0).getDate(),c=0;for(let i=1;i<=last;i++)if(ok(h,f(new Date(y,m,i))))c++;
return `<p class="small"><b>${escapeHTML(h.name)}</b> : série de ${n} jour(s) · ${Math.round(c/last*100)} % ce mois-ci</p>`}).join(''):'<p class="small">Tes séries apparaîtront ici.</p>'}
{const rh=renderHabits;renderHabits=function(){rh();habStats()}}
let recT=readStore('athleteRecTasks',[]);
function taskRoll(){let td=localDate(new Date()),wk0=localDate(mon(td)),ch=false;tasks.forEach(t=>{if(t.scope==='day'&&t.key<td&&!t.done){t.key=td;ch=true}});
recT.forEach(r=>{let sc=r.rec==='week'?'week':'day',k=sc==='week'?wk0:td;if(!tasks.some(t=>t.recId===r.id&&t.key===k)){tasks.push({id:Date.now()+Math.floor(Math.random()*1e5),text:r.text,scope:sc,key:k,done:false,star:false,subs:[],rec:r.rec,recId:r.id});ch=true}});if(ch)put('athleteTasks',tasks)}
E('taskText').insertAdjacentHTML('afterend','<select id="taskRec"><option value="">Une seule fois</option><option value="day">Tous les jours</option><option value="week">Toutes les semaines</option></select>');
function taskAdd(){let x=E('taskText').value.trim();if(!x)return;let rec=E('taskRec').value,[sc,k]=noteKey(noteTab);if(rec){recT.push({id:Date.now(),text:x,rec});put('athleteRecTasks',recT);E('taskText').value='';taskRoll();taskSave();return}
tasks.push({id:Date.now(),text:x,scope:sc,key:k,done:false,star:false,subs:[]});E('taskText').value='';taskSave()}
function taskDel(id){let t=tasks.find(x=>x.id===id);if(!t||!confirm('Supprimer cette tâche ?'))return;if(t.recId&&confirm('Cette tâche se répète. Supprimer aussi les prochaines répétitions ?')){recT=recT.filter(r=>r.id!==t.recId);put('athleteRecTasks',recT)}tasks=tasks.filter(x=>x.id!==id);taskSave()}
taskRoll();{const rn2=renderNotes;renderNotes=function(){taskRoll();rn2()}}
let wat=readObjectStore('athleteWater',{}),ng=readObjectStore('athleteNutGoal',{kcal:0,water:2000});
E('nutTotal').insertAdjacentHTML('afterend','<div id="nutExtra"></div>');
function nutExtra(){let l=nutri.filter(x=>x.date===nutDate),k=l.reduce((a,x)=>a+(x.kcal||0),0),w=wat[nutDate]||0,gw=ng.water||2000,fr={};nutri.forEach(x=>{let n=x.food.trim().toLowerCase();fr[n]=fr[n]||{c:0};fr[n].c++;fr[n].x=x});let top=Object.values(fr).sort((a,b)=>b.c-a.c).slice(0,8),
bar=(v,g)=>`<div class="bar-row"><div><i style="width:${Math.min(100,v/g*100)}%"></i></div><b>${Math.round(v/g*100)}%</b></div>`;
E('nutExtra').innerHTML=`<div class="card"><b>Objectifs du jour</b><div class="form-row"><div><label>Calories</label><input type="number" id="ngK" value="${ng.kcal||''}" placeholder="Ex : 2500" onchange="ngSet()"></div><div><label>Eau (ml)</label><input type="number" id="ngW" value="${ng.water||''}" onchange="ngSet()"></div></div>${ng.kcal?`<p class="small">Calories : ${k} / ${ng.kcal} kcal</p>`+bar(k,ng.kcal):''}<p class="small">Eau : ${w} / ${gw} ml</p>${bar(w,gw)}<div class="session-actions"><button class="secondary" onclick="waterAdd(250)">+ 250 ml</button><button class="secondary" onclick="waterAdd(500)">+ 500 ml</button><button class="secondary" onclick="waterAdd(-250)">− 250 ml</button></div></div>`+(top.length?`<div class="card"><b>Mes aliments fréquents</b><div class="chips">${top.map(f=>`<button class="chip" onclick="favFood('${f.x.id}')">${escapeHTML(f.x.food)}</button>`).join('')}</div></div>`:'')}
function ngSet(){ng={kcal:Number(E('ngK').value)||0,water:Number(E('ngW').value)||2000};put('athleteNutGoal',ng);renderNutrition()}
function waterAdd(n){wat[nutDate]=Math.max(0,(wat[nutDate]||0)+n);put('athleteWater',wat);renderNutrition()}
function favFood(id){let x=nutri.find(y=>String(y.id)===id);if(!x)return;nutOpen=true;renderNutrition();E('nutFood').value=x.food;E('nutGrams').value=x.grams;E('nutKcal').value=x.kcal||'';E('nutMeal').value=x.meal}
{const rn=renderNutrition;renderNutrition=function(){rn();nutExtra()}}
document.write('<script src="app8.js"><\/script>');
