'use strict';
/* ================= Информатика 5–7 · тренажёр ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s ?? '').trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
const shuffle = a => { const r=[...a]; for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]];} return r; };
const pick = (a,n) => shuffle(a).slice(0,n);
const fmtTime = s => String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const TYPE_NAMES = {choice:'Выбор',input:'Ввод',truefalse:'Верно/неверно',order:'Порядок',match:'Сопоставление',categorize:'Категории'};
const LVL = {easy:'Простое',medium:'Среднее',hard:'Сложное'};

const state = {
  cls: null, topic: null, section: null,
  tasks: [], answers: {}, progress: {done:0, ok:0, bad:0, total:0, seen:new Set()},
  custom: JSON.parse(localStorage.getItem('customTasks') || '[]'),
  best: JSON.parse(localStorage.getItem('bestResults') || '{}'),
  work: null,          // активная работа {mode,title,tasks,answers,start,elapsed}
  timer: null,
  board: {color:'#3b5bdb', size:2, line:false, eraser:false, drawing:false, lx:0, ly:0, sx:0, sy:0, snap:null, undo:[]}
};

/* ---------- тосты / подтверждение ---------- */
function toast(msg, type='ok', action){
  const el = document.createElement('div');
  el.className = 'toast' + (type==='warn'?' warn':type==='err'?' err':'');
  el.innerHTML = `<span>${esc(msg)}</span>`;
  if(action){ const b=document.createElement('button'); b.textContent=action.label; b.onclick=()=>{action.fn();kill();}; el.appendChild(b); }
  $('#toasts').appendChild(el);
  const kill=()=>{ el.style.opacity='0'; setTimeout(()=>el.remove(),250); };
  setTimeout(kill, action?6000:3200);
}
function confirmDlg(text){
  return new Promise(res=>{
    $('#confirm-text').textContent = text;
    openModal('#modal-confirm');
    const done=v=>{ closeModal('#modal-confirm'); $('#confirm-yes').onclick=$('#confirm-no').onclick=null; res(v); };
    $('#confirm-yes').onclick=()=>done(true);
    $('#confirm-no').onclick=()=>done(false);
  });
}
function openModal(sel){ $(sel).classList.add('open'); }
function closeModal(sel){ $(sel).classList.remove('open'); }

/* ---------- данные ---------- */
function topicsOf(cls){ return (APP_DATA[cls]?.sections||[]).flatMap(s=>s.topics); }
function findTopic(id){ for(const c of [5,6,7]){ const t=topicsOf(c).find(t=>t.id===id); if(t) return {cls:c, topic:t}; } return null; }
function findSection(cls, topicId){ return APP_DATA[cls].sections.find(s=>s.topics.some(t=>t.id===topicId)); }
function collectTopic(topic){
  const all = {easy:[...(topic.tasks.easy||[])], medium:[...(topic.tasks.medium||[])], hard:[...(topic.tasks.hard||[])]};
  state.custom.filter(t=>t.topicId===topic.id).forEach(t=>{ (all[t.level]||(all[t.level]=[])).push(t); });
  ['easy','medium','hard'].forEach(l=>all[l].forEach((t,i)=>{ t.level=l; t.topicId=topic.id; if(!t.uid) t.uid=`${topic.id}_${l}_${i}`; }));
  return all;
}
function collectSection(sec){
  const all={easy:[],medium:[],hard:[]};
  sec.topics.forEach(t=>{ const tt=collectTopic(t); all.easy.push(...tt.easy); all.medium.push(...tt.medium); all.hard.push(...tt.hard); });
  return all;
}
function selectTasks(all,e,m,h){ return [...pick(all.easy,e),...pick(all.medium,m),...pick(all.hard,h)]; }
function countAll(){ let n=0; [5,6,7].forEach(c=>topicsOf(c).forEach(t=>{const a=collectTopic(t); n+=a.easy.length+a.medium.length+a.hard.length;})); return n; }

/* ---------- проверка ответа (единая) ---------- */
function evaluate(task, ans){
  if(ans===undefined||ans===null||ans==='') return false;
  switch(task.type){
    case 'choice': case 'input': return norm(ans)===norm(task.answer);
    case 'truefalse': return ans===task.answer;
    case 'order': return Array.isArray(ans)&&JSON.stringify(ans.map(norm))===JSON.stringify(task.correct.map(norm));
    case 'match': return typeof ans==='object'&&ans.matched===ans.total;
    case 'categorize': return task.items.every(it=>ans[it.text]===it.cat);
  }
  return false;
}
function correctText(t){
  switch(t.type){
    case 'choice': case 'input': return t.answer;
    case 'truefalse': return t.answer?'Верно':'Неверно';
    case 'order': return t.correct.join(' → ');
    case 'match': return t.pairs.map(p=>`${p.left} ↔ ${p.right}`).join('; ');
    case 'categorize': return t.items.map(i=>`${i.text} → ${i.cat}`).join('; ');
  }
  return '—';
}
function userText(t,a){
  if(a===undefined||a===null||a==='') return '—';
  if(typeof a==='boolean') return a?'Верно':'Неверно';
  if(Array.isArray(a)) return a.join(' → ');
  if(t.type==='match') return `сопоставлено ${a.matched} из ${a.total}`;
  if(typeof a==='object'){ const e=Object.entries(a); return e.length?e.map(([k,v])=>`${k} → ${v}`).join('; '):'—'; }
  return String(a);
}

/* ---------- конструктор тела задания ---------- */
function buildBody(task, idx, answers, onChange){
  const body=document.createElement('div');
  const fire=()=>onChange&&onChange();
  if(task.type==='choice'){
    const w=document.createElement('div'); w.className='choices';
    task.options.forEach(o=>{
      const b=document.createElement('button'); b.textContent=o;
      if(answers[idx]===o) b.classList.add('sel');
      b.onclick=()=>{ w.querySelectorAll('button').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); answers[idx]=o; fire(); };
      w.appendChild(b);
    });
    body.appendChild(w);
  } else if(task.type==='input'){
    const w=document.createElement('div'); w.className='ansin';
    const inp=document.createElement('input'); inp.type='text'; inp.placeholder='Введите ответ…'; inp.value=answers[idx]||'';
    inp.oninput=()=>{ answers[idx]=inp.value; fire(); };
    inp.onkeydown=e=>{ if(e.key==='Enter'){ const btn=body.parentElement?.querySelector('.check-btn'); if(btn) btn.click(); } };
    w.appendChild(inp); body.appendChild(w);
  } else if(task.type==='truefalse'){
    const w=document.createElement('div'); w.className='tfrow';
    [[true,'✅ Верно','sel-t'],[false,'❌ Неверно','sel-f']].forEach(([v,l,c])=>{
      const b=document.createElement('button'); b.textContent=l;
      if(answers[idx]===v) b.classList.add(c);
      b.onclick=()=>{ w.querySelectorAll('button').forEach(x=>x.classList.remove('sel-t','sel-f')); b.classList.add(c); answers[idx]=v; fire(); };
      w.appendChild(b);
    });
    body.appendChild(w);
  } else if(task.type==='order'){
    let order = Array.isArray(answers[idx]) ? [...answers[idx]] : shuffle(task.items);
    if(JSON.stringify(order)===JSON.stringify(task.correct)&&order.length>1) order=shuffle(order);
    answers[idx]=[...order];
    const ul=document.createElement('ul'); ul.className='olist';
    const render=()=>{
      ul.innerHTML='';
      order.forEach((txt,i)=>{
        const li=document.createElement('li');
        li.innerHTML=`<span>${esc(txt)}</span><span class="octrl"><button ${i===0?'disabled':''}>▲</button><button ${i===order.length-1?'disabled':''}>▼</button></span>`;
        const [up,dn]=li.querySelectorAll('button');
        up.onclick=()=>{ [order[i],order[i-1]]=[order[i-1],order[i]]; answers[idx]=[...order]; render(); fire(); };
        dn.onclick=()=>{ [order[i],order[i+1]]=[order[i+1],order[i]]; answers[idx]=[...order]; render(); fire(); };
        ul.appendChild(li);
      });
    };
    render(); body.appendChild(ul);
  } else if(task.type==='match'){
    if(!answers[idx]||typeof answers[idx]!=='object') answers[idx]={matched:0,total:task.pairs.length,map:{}};
    const st=answers[idx];
    const w=document.createElement('div'); w.className='mgrid';
    const L=document.createElement('div'); L.className='mcol';
    const R=document.createElement('div'); R.className='mcol';
    task.pairs.forEach((p,i)=>{
      const b=document.createElement('button'); b.textContent=p.left; b.dataset.i=i;
      if(st.map[i]!==undefined) b.classList.add('done');
      L.appendChild(b);
    });
    shuffle(task.pairs.map((p,i)=>({t:p.right,i}))).forEach(o=>{
      const b=document.createElement('button'); b.textContent=o.t; b.dataset.i=o.i;
      if(Object.values(st.map).includes(o.i)) b.classList.add('done');
      R.appendChild(b);
    });
    let sel=null;
    w.onclick=e=>{
      const b=e.target.closest('button'); if(!b||b.classList.contains('done')) return;
      if(b.parentElement===L){ L.querySelectorAll('button').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); sel=b; }
      else if(sel){
        if(sel.dataset.i===b.dataset.i){
          sel.classList.add('done'); b.classList.add('done'); sel.classList.remove('sel');
          st.map[sel.dataset.i]=+b.dataset.i; st.matched=Object.keys(st.map).length; sel=null; fire();
        } else { b.classList.add('err'); setTimeout(()=>b.classList.remove('err'),400); }
      }
    };
    w.appendChild(L); w.appendChild(R); body.appendChild(w);
  } else if(task.type==='categorize'){
    if(!answers[idx]||typeof answers[idx]!=='object') answers[idx]={};
    const map=answers[idx];
    const w=document.createElement('div');
    const pool=document.createElement('div'); pool.className='kpool';
    const bins=document.createElement('div'); bins.className='kbins';
    const zones={};
    task.categories.forEach(cat=>{
      const bin=document.createElement('div'); bin.className='kbin';
      bin.innerHTML=`<h4>${esc(cat)}</h4>`;
      const z=document.createElement('div'); z.className='kdrop'; bin.appendChild(z); zones[cat]=z;
      bin.onclick=()=>{ const s=pool.querySelector('.kitem.sel'); if(s){ s.classList.remove('sel'); z.appendChild(s); map[s.textContent]=cat; fire(); } };
      bins.appendChild(bin);
    });
    shuffle(task.items).forEach(it=>{
      const el=document.createElement('div'); el.className='kitem'; el.textContent=it.text;
      el.onclick=e=>{
        e.stopPropagation();
        if(el.parentElement.classList.contains('kdrop')){ pool.appendChild(el); delete map[el.textContent]; fire(); }
        else { pool.querySelectorAll('.kitem').forEach(x=>x.classList.remove('sel')); el.classList.add('sel'); }
      };
      (map[it.text]!==undefined && zones[map[it.text]] ? zones[map[it.text]] : pool).appendChild(el);
    });
    w.appendChild(pool); w.appendChild(bins); body.appendChild(w);
  }
  return body;
}
function cardHead(task,i){
  return `<div class="pbadge"><span class="bt ${task.level}">${LVL[task.level]}</span><span class="bt type">${TYPE_NAMES[task.type]||task.type}</span><span class="pn">№${i+1}</span></div><div class="pq">${esc(task.question)}</div>`;
}

/* ---------- экраны ---------- */
async function showScreen(name){
  if(state.timer && name!=='control' && name!=='results'){
    if(!(await confirmDlg('Работа ещё идёт. Покинуть страницу? Прогресс сохранён — работу можно продолжить с главной.'))) return;
    pauseWork();
  }
  $$('.screen').forEach(s=>s.classList.remove('active'));
  $('#screen-'+name)?.classList.add('active');
  window.scrollTo({top:0});
  syncPills();
}
function syncPills(){
  $$('#class-pills button').forEach(b=>b.classList.toggle('on', +b.dataset.cls===state.cls));
}
function updateRing(){
  const total = topicsOf(5).length+topicsOf(6).length+topicsOf(7).length;
  const done = Object.keys(state.best).filter(k=>k.startsWith('test:')).length;
  const pct = total?Math.round(done/total*100):0;
  $('#ringfg').style.strokeDashoffset = (69.1*(1-pct/100)).toFixed(1);
  $('#ringtxt').textContent = pct+'%';
}

/* ---------- главная ---------- */
function renderHome(){
  const grid=$('#class-grid'); grid.innerHTML='';
  const icons={5:'🌱',6:'🚀',7:'⚡'};
  const desc={5:'Информация вокруг нас, компьютер, кодирование, текст и таблицы.',6:'Объекты и системы, модели, отношения, таблицы и диаграммы.',7:'Измерение информации, устройство ПК, сети, текст, графика, мультимедиа.'};
  [5,6,7].forEach(c=>{
    const topics=topicsOf(c);
    const tasks=topics.reduce((a,t)=>{const x=collectTopic(t);return a+x.easy.length+x.medium.length+x.hard.length;},0);
    const done=topics.filter(t=>state.best['test:'+t.id]!==undefined).length;
    const card=document.createElement('div'); card.className=`tcard gc${c}`;
    card.innerHTML=`<button class="tcard-in"><span class="tnum">${icons[c]} Курс ${c} класса</span><h3>${c} класс</h3><p class="tdesc">${desc[c]}</p>
      <div class="tprog"><i style="width:${topics.length?done/topics.length*100:0}%"></i></div>
      <div class="tmeta"><span class="mchip">${topics.length} тем</span><span class="mchip">${tasks} заданий</span>${done?`<span class="mchip ok">пройдено ${done}</span>`:''}</div></button>`;
    card.querySelector('button').onclick=()=>{ state.cls=c; renderThemes(); showScreen('themes'); };
    grid.appendChild(card);
  });
  $('#home-stats').innerHTML=`<span class="hstat"><b>3</b>класса</span><span class="hstat"><b>${topicsOf(5).length+topicsOf(6).length+topicsOf(7).length}</b>тем</span><span class="hstat"><b>${countAll()}</b>заданий</span><span class="hstat"><b>6</b>типов заданий</span>`;
  renderResume();
  updateRing();
}
function renderResume(){
  const box=$('#resume-box'); box.innerHTML='';
  const saved=JSON.parse(localStorage.getItem('savedWork')||'null');
  if(!saved) return;
  const d=document.createElement('div'); d.className='resume-card';
  d.innerHTML=`<span style="font-size:22px">💾</span><div style="flex:1;min-width:200px"><b>Незавершённая работа</b><p class="gsub">${esc(saved.title)} · отвечено ${Object.keys(saved.answers).length} из ${saved.tasks.length} · время ${fmtTime(saved.elapsed)}</p></div>`;
  const go=document.createElement('button'); go.className='btn btn-p btn-sm'; go.textContent='Продолжить';
  go.onclick=()=>resumeWork(saved);
  const del=document.createElement('button'); del.className='btn btn-s btn-sm'; del.textContent='Удалить';
  del.onclick=async()=>{ if(await confirmDlg('Удалить сохранённую работу?')){ localStorage.removeItem('savedWork'); renderResume(); } };
  d.appendChild(go); d.appendChild(del); box.appendChild(d);
}

/* ---------- темы ---------- */
function renderThemes(filter=''){
  const wrap=$('#themes-wrap'); wrap.className=`wrap gc${state.cls}`;
  $('#crumb-class').textContent=`${state.cls} класс`;
  $('#themes-num').textContent=state.cls;
  $('#themes-title').textContent=`${state.cls} класс — оглавление`;
  const data=APP_DATA[state.cls];
  const q=filter.trim().toLowerCase();
  const list=$('#themes-list'); list.innerHTML='';
  let shown=0;
  data.sections.forEach((sec,si)=>{
    const topics=sec.topics.filter(t=>!q||t.title.toLowerCase().includes(q)||sec.title.toLowerCase().includes(q));
    if(!topics.length) return;
    shown+=topics.length;
    const head=document.createElement('div'); head.className='sect-head';
    head.innerHTML=`<span class="bignum" style="font-family:var(--serif);font-size:34px;font-weight:700;color:var(--accent);opacity:.5">${si+1}</span><h2>${esc(sec.title)}</h2>`;
    list.appendChild(head);
    const cards=document.createElement('div'); cards.className='cards';
    topics.forEach(t=>{
      const all=collectTopic(t);
      const n=all.easy.length+all.medium.length+all.hard.length;
      const best=state.best['test:'+t.id];
      const card=document.createElement('div'); card.className='tcard';
      card.innerHTML=`<button class="tcard-in"><span class="tnum">📄 topic_${esc(t.id)}.js</span><h3>${esc(t.title)}</h3>
        <p class="tdesc">${esc((t.theory||'').slice(0,110))}…</p>
        <div class="tmeta"><span class="mchip">${n} заданий</span>${best!==undefined?`<span class="mchip gr${best>=90?5:best>=75?4:best>=50?3:2}">лучший ${best}%</span>`:''}</div></button>`;
      card.querySelector('button').onclick=()=>openTopic(t,sec);
      cards.appendChild(card);
    });
    list.appendChild(cards);
  });
  if(!shown) list.innerHTML='<div class="blk"><p>Ничего не найдено. Измените запрос.</p></div>';
  $('#themes-meta').innerHTML=`<span class="mchip">${data.sections.length} глав</span><span class="mchip">${topicsOf(state.cls).length} тем</span>`;
}
function openTopic(topic,sec){
  state.topic=topic; state.section=sec||findSection(state.cls,topic.id);
  const wrap=$('#topic-wrap'); wrap.className=`wrap gc${state.cls}`;
  $('#crumb-back').textContent=`${state.cls} класс`;
  $('#crumb-topic').textContent=topic.title;
  $('#topic-num').textContent=topic.title.match(/[\d.]+/)?.[0]||'§';
  $('#tasks-title').textContent=topic.title;
  const all=collectTopic(topic);
  $('#topic-meta').innerHTML=`<span class="mchip" style="background:var(--accent);color:#fff;border:none">${state.cls} класс</span><span class="mchip">${all.easy.length+all.medium.length+all.hard.length} заданий</span>`;
  $('#theory-head').textContent=topic.title;
  $('#theory-text').textContent=topic.theory||'Теория не добавлена.';
  switchTab('practice');
  generatePractice();
  showScreen('tasks');
}
function switchTab(name){
  $$('#screen-tasks .tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===name));
  $$('#screen-tasks .tabc').forEach(c=>c.classList.remove('active'));
  $('#tab-'+name).classList.add('active');
}

/* ---------- практика ---------- */
function generatePractice(){
  const all=collectTopic(state.topic);
  state.tasks=selectTasks(all,4,4,2);
  state.answers={};
  state.progress={done:0,ok:0,bad:0,total:state.tasks.length,seen:new Set()};
  renderPractice(); updateProgress();
}
function updateProgress(){
  const p=state.progress;
  $('#progress-completed').textContent=`${p.done}/${p.total}`;
  $('#progress-correct').textContent=p.ok;
  $('#progress-incorrect').textContent=p.bad;
  $('#progress-fill').style.width=(p.total?p.done/p.total*100:0)+'%';
}
function renderPractice(){
  const box=$('#tasks-container'); box.innerHTML='';
  state.tasks.forEach((task,i)=>{
    const card=document.createElement('div'); card.className='pcard'; card.style.animationDelay=(i*.04)+'s';
    card.innerHTML=cardHead(task,i);
    card.appendChild(buildBody(task,i,state.answers));
    const ctrl=document.createElement('div'); ctrl.className='pctrl';
    const check=document.createElement('button'); check.className='btn btn-p btn-sm check-btn'; check.textContent='Проверить';
    check.onclick=()=>{
      const ok=evaluate(task,state.answers[i]);
      let v=card.querySelector('.verdict'); if(!v){ v=document.createElement('div'); card.appendChild(v); }
      v.className='verdict '+(ok?'ok':'bad');
      v.innerHTML=ok?'✅ Верно!':`❌ Неверно. Правильный ответ: <b>${esc(correctText(task))}</b>`;
      let s=card.querySelector('.solbox'); if(!s){ s=document.createElement('div'); s.className='solbox'; card.appendChild(s); }
      s.innerHTML=`<b>💡 Решение:</b> ${esc(task.solution||'—')}`;
      if(!state.progress.seen.has(i)){
        state.progress.seen.add(i); state.progress.done++;
        ok?state.progress.ok++:state.progress.bad++;
        updateProgress();
        if(state.progress.done===state.progress.total){
          const pct=Math.round(state.progress.ok/state.progress.total*100);
          toast(pct===100?'🏆 Идеально! Все задания верно!':pct>=80?`⭐ Отличный результат: ${pct}%`:pct>=60?`👍 Хорошо: ${pct}%`:`📚 ${pct}% — стоит повторить тему.`, pct>=60?'ok':'warn');
        }
      }
    };
    ctrl.appendChild(check); card.appendChild(ctrl);
    box.appendChild(card);
  });
}

/* ---------- работа (проверочная/контрольная) + автосохранение ---------- */
function startWork(mode){
  if(!state.topic){ toast('Сначала выберите тему.','warn'); return; }
  let tasks,title;
  if(mode==='test'){
    const all=collectTopic(state.topic);
    if(all.easy.length<4||all.medium.length<4||all.hard.length<2){ toast('Недостаточно заданий для проверочной.','err'); return; }
    tasks=shuffle(selectTasks(all,4,4,2));
    title=`Проверочная: ${state.topic.title}`;
  } else {
    const all=collectSection(state.section);
    if(all.easy.length<8||all.medium.length<8||all.hard.length<4){ toast('Недостаточно заданий в главе для контрольной.','err'); return; }
    tasks=shuffle(selectTasks(all,8,8,4));
    title=`Контрольная: ${state.section.title}`;
  }
  state.work={mode,title,cls:state.cls,topicId:state.topic.id,tasks,answers:{},start:Date.now(),elapsed:0};
  launchWork();
}
function launchWork(){
  const w=state.work;
  $('#control-title').textContent=w.title;
  $('#control-subtitle').textContent=`${w.mode==='test'?'Проверочная по теме':'Контрольная по главе'} · ${w.tasks.length} заданий · ${w.cls} класс`;
  $('#control-total').textContent=w.tasks.length;
  const box=$('#control-container'); box.innerHTML='';
  w.tasks.forEach((task,i)=>{
    const card=document.createElement('div'); card.className='pcard';
    card.innerHTML=cardHead(task,i);
    card.appendChild(buildBody(task,i,w.answers,saveWork));
    box.appendChild(card);
  });
  startTimer();
  showScreen('control');
  saveWork();
}
function startTimer(){
  stopTimer();
  const w=state.work;
  $('#control-timer').textContent=fmtTime(w.elapsed);
  state.timer=setInterval(()=>{
    w.elapsed++;
    $('#control-timer').textContent=fmtTime(w.elapsed);
    if(w.elapsed%5===0) saveWork();
  },1000);
}
function stopTimer(){ if(state.timer){ clearInterval(state.timer); state.timer=null; } }
let saveT=null;
function saveWork(){
  clearTimeout(saveT);
  saveT=setTimeout(()=>{
    if(!state.work) return;
    const w=state.work;
    localStorage.setItem('savedWork',JSON.stringify({mode:w.mode,title:w.title,cls:w.cls,topicId:w.topicId,tasks:w.tasks,answers:w.answers,elapsed:w.elapsed}));
    const h=$('#save-hint'); h.textContent='💾 сохранено'; setTimeout(()=>h.textContent='💾 автосохранение',1200);
  },300);
}
function pauseWork(){ stopTimer(); saveWork(); state.work=null; }
function resumeWork(saved){
  state.cls=saved.cls;
  const f=findTopic(saved.topicId);
  if(f){ state.topic=f.topic; state.section=findSection(saved.cls,saved.topicId); }
  state.work={mode:saved.mode,title:saved.title,cls:saved.cls,topicId:saved.topicId,tasks:saved.tasks,answers:saved.answers||{},start:Date.now(),elapsed:saved.elapsed||0};
  launchWork();
  toast('Работа восстановлена. Продолжайте!');
}
async function finishWork(){
  const w=state.work;
  const answered=w.tasks.filter((t,i)=>{ const a=w.answers[i]; return a!==undefined&&a!==''&&!(typeof a==='object'&&!Array.isArray(a)&&t.type!=='match'&&Object.keys(a).length===0); }).length;
  const un=w.tasks.length-answered;
  if(!(await confirmDlg(un>0?`Вы не ответили на ${un} заданий. Завершить работу?`:'Завершить работу и узнать результат?'))) return;
  stopTimer();
  let ok=0;
  const review=w.tasks.map((t,i)=>{ const c=evaluate(t,w.answers[i]); if(c)ok++; return {task:t,ans:w.answers[i],ok:c}; });
  const pct=Math.round(ok/w.tasks.length*100);
  const grade=pct>=90?5:pct>=75?4:pct>=50?3:2;
  const key=w.mode==='test'?'test:'+w.topicId:'control:'+w.title;
  if(state.best[key]===undefined||pct>state.best[key]){ state.best[key]=pct; localStorage.setItem('bestResults',JSON.stringify(state.best)); }
  localStorage.removeItem('savedWork');
  state.lastReview={title:w.title,review,ok,total:w.tasks.length,pct,grade,time:w.elapsed};
  state.work=null;
  renderResults();
  showScreen('results');
  updateRing();
}
function renderResults(){
  const r=state.lastReview;
  const g=$('#results-grade'); g.textContent=r.grade; g.className='gradebig g'+r.grade;
  $('#results-correct').textContent=r.ok;
  $('#results-total').textContent=r.total;
  $('#results-percent').textContent=r.pct;
  $('#results-time').textContent=fmtTime(r.time);
  $('#results-msg').textContent=r.grade===5?'Блестяще! Материал освоен полностью.':r.grade===4?'Отличный результат — тема засчитана!':r.grade===3?'Неплохо, но повторите теорию и потренируйтесь.':'Вернитесь к теории и разберите ошибки.';
  const box=$('#results-review'); box.innerHTML='';
  r.review.forEach((it,i)=>{
    const d=document.createElement('div'); d.className='qrev '+(it.ok?'ok':'bad');
    d.innerHTML=`<div class="rh">${it.ok?'✅':'❌'} <span>Задание ${i+1} · ${TYPE_NAMES[it.task.type]}</span></div>
      <div class="rq">${esc(it.task.question)}</div>
      <div class="ra">${it.ok?`<span style="color:var(--ok)">Ваш ответ верен: ${esc(correctText(it.task))}</span>`:`Ваш ответ: <b>${esc(userText(it.task,it.ans))}</b> · Правильно: <b style="color:var(--ok)">${esc(correctText(it.task))}</b>`}</div>
      <details><summary>Показать решение</summary><p>${esc(it.task.solution||'—')}</p></details>`;
    box.appendChild(d);
  });
}

/* ================= ПЕЧАТЬ (все функции в одном модале) ================= */
function printContext(){
  if(state.topic) return `${state.cls} класс · ${state.topic.title}`;
  if(state.cls) return `${state.cls} класс · выберите тему для точных материалов`;
  return 'Выберите класс и тему — материалы соберутся по ней';
}
function openPrint(){
  $('#print-context').textContent=printContext();
  openModal('#modal-print');
}
function pCheck(label){ return `<span><i class="pcheck"></i>${label}</span>`; }
function pTaskHTML(t,i){
  let h=`<div class="pprob"><div class="pn">№${i+1}. <span style="font-weight:400;font-size:11.5px;color:#555">${LVL[t.level]} · ${TYPE_NAMES[t.type]}</span></div><div>${esc(t.question)}</div>`;
  if(t.type==='choice'){
    h+='<div class="pblank">'+shuffle(t.options).map(o=>`<span style="margin-right:18px"><i class="pcheck"></i>${esc(o)}</span>`).join('')+'</div>';
  } else if(t.type==='truefalse'){
    h+=`<div class="ptf">${pCheck('Верно')}${pCheck('Неверно')}</div>`;
  } else if(t.type==='input'){
    h+='<div class="pblank">Ответ: ______________________________________________</div>';
  } else if(t.type==='order'){
    const items=shuffle(t.items);
    h+='<div class="porder-items">'+items.map((it,j)=>`<div><b>${j+1})</b> ${esc(it)}</div>`).join('')+'</div>';
    h+=`<div class="pblank">Порядок (впишите номера): <span class="pcells">${items.map(()=>'<i></i>').join('')}</span></div>`;
  } else if(t.type==='match'){
    const rights=shuffle(t.pairs.map(p=>p.right));
    h+='<table class="ptable"><tr><th>Понятие</th><th style="width:110px">Соответствие (буква)</th></tr>';
    t.pairs.forEach(p=>{ h+=`<tr><td>${esc(p.left)}</td><td class="fill-cell"></td></tr>`; });
    h+='</table><div class="pvariants-list"><b>Варианты:</b> '+rights.map((r,j)=>`<b>${String.fromCharCode(1040+j)})</b> ${esc(r)}`).join(' &nbsp; ')+'</div>';
  } else if(t.type==='categorize'){
    const cats=t.categories, items=shuffle(t.items.map(x=>x.text));
    const rows=Math.ceil(items.length/cats.length)+1;
    h+='<table class="ptable"><tr>'+cats.map(c=>`<th>${esc(c)}</th>`).join('')+'</tr>';
    for(let r=0;r<rows;r++) h+='<tr>'+cats.map(()=>'<td style="height:24px"></td>').join('')+'</tr>';
    h+='</table><div class="pvariants-list"><b>Элементы:</b> '+items.map(esc).join('; ')+'</div>';
  }
  return h+'</div>';
}
function pKeyHTML(tasks,label){
  let h=`<div class="pkey"><h2>Ответы и решения · ${label} (для учителя)</h2>`;
  tasks.forEach((t,i)=>{ h+=`<div class="kk"><b>№${i+1}. ${esc(correctText(t))}</b><br>${esc(t.solution||'—')}</div>`; });
  h+=`<div class="kk" style="margin-top:12px"><b>Шкала:</b> «5» — 90–100% · «4» — 75–89% · «3» — 50–74% · «2» — менее 50%</div></div>`;
  return h;
}
function pHead(title,variant,sub){
  return `<div class="phead"><h1>${title}</h1><span class="pv">${variant}</span></div>
  <div class="psub">${sub}</div>
  <div class="pfio"><span>Фамилия, имя:</span><span>Класс:</span><span>Дата:</span></div>`;
}
function doPrint(){
  if(!state.topic){ toast('Откройте тему, чтобы собрать материалы.','warn'); return; }
  const type=document.querySelector('input[name=ptype]:checked').value;
  const withKey=$('#p-key').checked;
  const two=$('#p-two').checked && (type==='test'||type==='control');
  const topic=state.topic, cls=state.cls;
  const sub=`${cls} класс · ${topic.title} · Информатика`;
  let html='';
  const foot='<div class="pfoot">Информатика 5–7 · vk.ru/archigpt</div>';

  if(type==='test'||type==='control'){
    const isC=type==='control';
    const all=isC?collectSection(state.section):collectTopic(topic);
    const need=isC?[8,8,4]:[4,4,2];
    if(all.easy.length<need[0]||all.medium.length<need[1]||all.hard.length<need[2]){ toast('Недостаточно заданий в банке.','err'); return; }
    const v1=selectTasks(all,...need);
    let v2=v1;
    if(two){
      const ids=new Set(v1.map(t=>t.uid));
      const rest={easy:all.easy.filter(t=>!ids.has(t.uid)),medium:all.medium.filter(t=>!ids.has(t.uid)),hard:all.hard.filter(t=>!ids.has(t.uid))};
      v2=(rest.easy.length>=need[0]&&rest.medium.length>=need[1]&&rest.hard.length>=need[2])?selectTasks(rest,...need):selectTasks(all,...need);
    }
    const title=isC?'Контрольная работа':'Проверочная работа';
    html+=`<div class="pvariant">${pHead(title,'Вариант 1',sub)}${v1.map(pTaskHTML).join('')}${foot}</div>`;
    if(two) html+=`<div class="pvariant">${pHead(title,'Вариант 2',sub)}${v2.map(pTaskHTML).join('')}${foot}</div>`;
    if(withKey){ html+=pKeyHTML(v1,'Вариант 1'); if(two) html+=pKeyHTML(v2,'Вариант 2'); }
  }
  else if(type==='cards'){
    const all=collectTopic(topic);
    const pool=shuffle([...all.easy,...all.medium]).slice(0,6);
    html+=`<div class="phead"><h1>Раздаточные карточки</h1><span class="pv">${cls} класс</span></div><div class="psub">${esc(topic.title)} · разрежьте по пунктиру</div><div class="pcards">`;
    pool.forEach((t,i)=>{
      let inner=`<div class="cq">${esc(t.question)}</div>`;
      if(t.type==='choice') inner+='<div>'+shuffle(t.options).map(o=>`<i class="pcheck"></i>${esc(o)}`).join('<br>')+'</div>';
      else if(t.type==='truefalse') inner+=`<div class="ptf">${pCheck('Верно')}${pCheck('Неверно')}</div>`;
      else if(t.type==='order'){ const it=shuffle(t.items); inner+=it.map((x,j)=>`<div>${j+1}) ${esc(x)}</div>`).join('')+`<div style="margin-top:4px">Порядок: <span class="pcells">${it.map(()=>'<i></i>').join('')}</span></div>`; }
      else inner+='<div class="ca">Ответ: ____________________</div>';
      html+=`<div class="pcard-cut"><div class="pcard-in"><div class="ch"><span>Карточка ${i+1}</span><span>${LVL[t.level]}</span></div>${inner}</div></div>`;
    });
    html+='</div>'+foot;
    if(withKey) html+=pKeyHTML(pool,'Карточки');
  }
  else if(type==='homework'){
    const all=collectTopic(topic);
    const tasks=selectTasks(all,3,3,2);
    html+=`<div class="phw">${pHead('Домашнее задание','Вариант',sub)}`;
    tasks.forEach((t,i)=>{ html+=pTaskHTML(t,i).replace('</div>','<div class="pwork"></div></div>'); });
    html+=foot+'</div>';
    if(withKey) html+=pKeyHTML(tasks,'Домашнее задание');
  }
  else if(type==='theory'){
    html+=`<div class="ptheory"><div class="phead"><h1>Опорный конспект</h1><span class="pv">${cls} класс</span></div><div class="psub">${esc(topic.title)}</div>`;
    html+=`<h2>Основные понятия</h2>`;
    (topic.theory||'').split(/(?<=\.)\s+/).forEach(s=>{ if(s.trim()) html+=`<p>${esc(s)}</p>`; });
    html+=`<h2>Мои заметки</h2><div class="pline"></div><div class="pline"></div><div class="pline"></div>`;
    html+=`<div class="pnote">Заполните пропуски и запишите 3 главных термина темы своими словами.</div>${foot}</div>`;
  }
  $('#print-root').innerHTML=`<div class="psheet">${html}</div>`;
  closeModal('#modal-print');
  setTimeout(()=>window.print(),80);
}

/* ================= РЕДАКТОР ЗАДАНИЙ ================= */
const ed={ editingUid:null };
function openEditor(){
  fillEditorTopics();
  renderEdList();
  openModal('#modal-editor');
}
function fillEditorTopics(){
  const sel=$('#ed-topic'); sel.innerHTML='';
  [5,6,7].forEach(c=>{
    APP_DATA[c].sections.forEach(sec=>{
      const g=document.createElement('optgroup'); g.label=`${c} класс · ${sec.title}`;
      sec.topics.forEach(t=>{ const o=document.createElement('option'); o.value=t.id; o.textContent=t.title; g.appendChild(o); });
      sel.appendChild(g);
    });
  });
  if(state.topic) sel.value=state.topic.id;
}
function allTasksFlat(){
  const out=[];
  [5,6,7].forEach(c=>topicsOf(c).forEach(t=>{
    const all=collectTopic(t);
    ['easy','medium','hard'].forEach(l=>all[l].forEach(task=>out.push({...task,cls:c,topicTitle:t.title,custom:String(task.uid).startsWith('custom_')||String(task.id).startsWith('custom_')})));
  }));
  return out;
}
function renderEdList(){
  const fc=$('#ed-f-class').value, ft=$('#ed-f-type').value, fq=norm($('#ed-f-q').value);
  const list=allTasksFlat().filter(t=>(!fc||t.cls==fc)&&(!ft||t.type===ft)&&(!fq||norm(t.question).includes(fq)));
  $('#ed-count').textContent=`Найдено: ${list.length} · своих: ${state.custom.length}`;
  const box=$('#ed-list'); box.innerHTML='';
  list.slice(0,200).forEach(t=>{
    const row=document.createElement('div'); row.className='ed-row-item';
    row.innerHTML=`<span class="tag${t.custom?' custom':''}">${t.cls}·${LVL[t.level][0]}</span><span class="q" title="${esc(t.question)}">${esc(t.question)}</span>`;
    const edit=document.createElement('button'); edit.textContent='✏️'; edit.title='Редактировать';
    edit.onclick=()=>loadEdForm(t);
    row.appendChild(edit);
    if(t.custom){
      const del=document.createElement('button'); del.className='del'; del.textContent='🗑'; del.title='Удалить';
      del.onclick=async()=>{
        if(!(await confirmDlg('Удалить задание?'))) return;
        const i=state.custom.findIndex(x=>x.id===t.id);
        if(i>=0){
          const removed=state.custom.splice(i,1)[0];
          persistCustom(); renderEdList();
          toast('Задание удалено.','warn',{label:'Отменить',fn:()=>{ state.custom.splice(i,0,removed); persistCustom(); renderEdList(); }});
        }
      };
      row.appendChild(del);
    }
    box.appendChild(row);
  });
  if(list.length>200) box.insertAdjacentHTML('beforeend','<p class="gsub" style="padding:8px">Показаны первые 200. Уточните фильтр.</p>');
}
function persistCustom(){ localStorage.setItem('customTasks',JSON.stringify(state.custom)); }
function edFields(){
  const type=$('#ed-type').value, box=$('#ed-fields'); box.innerHTML='';
  const dyn=document.createElement('div'); dyn.className='ed-dyn';
  const addRow=(vals=[],ph='')=>{
    const r=document.createElement('div'); r.className='dyn-row';
    vals.forEach(v=>{ const i=document.createElement('input'); i.type='text'; i.value=v; i.placeholder=ph; r.appendChild(i); });
    const rm=document.createElement('button'); rm.className='rm'; rm.textContent='✕'; rm.onclick=()=>r.remove(); r.appendChild(rm);
    dyn.appendChild(r); return r;
  };
  const addBtn=label=>{ const b=document.createElement('button'); b.className='add-row'; b.textContent='+ '+label; dyn.appendChild(b); return b; };
  if(type==='choice'){
    dyn.innerHTML='<p class="gsub" style="margin-bottom:8px">Варианты (отметьте правильный):</p>';
    const rows=[];
    const mk=(v='',correct=false)=>{
      const r=document.createElement('div'); r.className='dyn-row';
      r.innerHTML=`<input type="radio" name="ed-correct" ${correct?'checked':''} style="width:16px;height:16px;flex:none"><input type="text" value="${esc(v)}" placeholder="Вариант ответа">`;
      const rm=document.createElement('button'); rm.className='rm'; rm.textContent='✕'; rm.onclick=()=>r.remove(); r.appendChild(rm);
      dyn.appendChild(r); rows.push(r);
    };
    for(let i=0;i<4;i++) mk('',i===0);
    addBtn('вариант').onclick=()=>mk();
  } else if(type==='input'){
    dyn.innerHTML='<label style="margin:0">Правильный ответ<input type="text" id="ed-answer"></label>';
  } else if(type==='truefalse'){
    dyn.innerHTML='<div class="ed-radio"><label><input type="radio" name="ed-tf" value="true" checked> Верно</label><label><input type="radio" name="ed-tf" value="false"> Неверно</label></div>';
  } else if(type==='order'){
    dyn.innerHTML='<p class="gsub" style="margin-bottom:8px">Элементы в ПРАВИЛЬНОМ порядке:</p>';
    for(let i=0;i<4;i++) addRow([''],'Элемент');
    addBtn('элемент').onclick=()=>addRow([''],'Элемент');
  } else if(type==='match'){
    dyn.innerHTML='<p class="gsub" style="margin-bottom:8px">Пары: слева — понятие, справа — соответствие:</p>';
    for(let i=0;i<4;i++) addRow(['',''],'');
    addBtn('пару').onclick=()=>addRow(['',''],'');
  } else if(type==='categorize'){
    dyn.innerHTML='<p class="gsub" style="margin-bottom:8px">Категории (через запятую):</p><input type="text" id="ed-cats" placeholder="Категория 1, Категория 2" style="width:100%;margin-bottom:10px"><p class="gsub" style="margin-bottom:8px">Элементы и их категории:</p>';
    const mkItem=(text='',catIdx=0)=>{
      const r=document.createElement('div'); r.className='dyn-row';
      r.innerHTML=`<input type="text" value="${esc(text)}" placeholder="Элемент"><input type="number" min="1" value="${catIdx+1}" style="width:70px;flex:none" title="Номер категории">`;
      const rm=document.createElement('button'); rm.className='rm'; rm.textContent='✕'; rm.onclick=()=>r.remove(); r.appendChild(rm);
      dyn.appendChild(r);
    };
    for(let i=0;i<4;i++) mkItem('',i%2);
    addBtn('элемент').onclick=()=>mkItem();
  }
  box.appendChild(dyn);
}
function loadEdForm(t){
  ed.editingUid=t.custom?t.id:null;
  $('#ed-id').value=t.custom?t.id:'';
  $('#ed-topic').value=t.topicId;
  $('#ed-level').value=t.level;
  $('#ed-type').value=t.type;
  $('#ed-question').value=t.question;
  $('#ed-solution').value=t.solution||'';
  edFields();
  const dyn=$('#ed-fields .ed-dyn');
  if(t.type==='choice'){
    const rows=[...dyn.querySelectorAll('.dyn-row')];
    while(rows.length<t.options.length){ dyn.querySelector('.add-row').click(); rows.push(dyn.querySelectorAll('.dyn-row')[rows.length]); }
    [...dyn.querySelectorAll('.dyn-row')].forEach((r,i)=>{
      r.querySelector('input[type=text]').value=t.options[i]||'';
      r.querySelector('input[type=radio]').checked=(t.options[i]===t.answer);
    });
  } else if(t.type==='input'){ $('#ed-answer').value=t.answer; }
  else if(t.type==='truefalse'){ dyn.querySelector(`input[value="${t.answer}"]`).checked=true; }
  else if(t.type==='order'){
    const rows=[...dyn.querySelectorAll('.dyn-row')];
    while(rows.length<t.correct.length){ dyn.querySelector('.add-row').click(); rows.push(dyn.querySelectorAll('.dyn-row')[rows.length]); }
    [...dyn.querySelectorAll('.dyn-row')].forEach((r,i)=>r.querySelector('input').value=t.correct[i]||'');
  } else if(t.type==='match'){
    const rows=[...dyn.querySelectorAll('.dyn-row')];
    while(rows.length<t.pairs.length){ dyn.querySelector('.add-row').click(); rows.push(dyn.querySelectorAll('.dyn-row')[rows.length]); }
    [...dyn.querySelectorAll('.dyn-row')].forEach((r,i)=>{ const ins=r.querySelectorAll('input'); ins[0].value=t.pairs[i]?.left||''; ins[1].value=t.pairs[i]?.right||''; });
  } else if(t.type==='categorize'){
    $('#ed-cats').value=t.categories.join(', ');
    const rows=[...dyn.querySelectorAll('.dyn-row')];
    while(rows.length<t.items.length){ dyn.querySelector('.add-row').click(); rows.push(dyn.querySelectorAll('.dyn-row')[rows.length]); }
    [...dyn.querySelectorAll('.dyn-row')].forEach((r,i)=>{ const ins=r.querySelectorAll('input'); ins[0].value=t.items[i]?.text||''; ins[1].value=t.categories.indexOf(t.items[i]?.cat)+1||1; });
  }
  switchEdTab('form');
}
function saveEdForm(){
  const question=$('#ed-question').value.trim();
  if(!question){ toast('Заполните вопрос.','warn'); return; }
  const type=$('#ed-type').value;
  const t={ id:$('#ed-id').value||('custom_'+Date.now()), topicId:$('#ed-topic').value, level:$('#ed-level').value, type, question, solution:$('#ed-solution').value.trim() };
  const dyn=$('#ed-fields .ed-dyn');
  try{
    if(type==='choice'){
      const rows=[...dyn.querySelectorAll('.dyn-row')];
      t.options=rows.map(r=>r.querySelector('input[type=text]').value.trim()).filter(Boolean);
      const checked=rows.find(r=>r.querySelector('input[type=radio]').checked);
      t.answer=checked?.querySelector('input[type=text]').value.trim();
      if(t.options.length<2||!t.answer||!t.options.includes(t.answer)) throw 'Нужно ≥2 вариантов и отмеченный правильный ответ.';
    } else if(type==='input'){
      t.answer=$('#ed-answer').value.trim();
      if(!t.answer) throw 'Укажите правильный ответ.';
    } else if(type==='truefalse'){
      t.answer=dyn.querySelector('input[name=ed-tf]:checked').value==='true';
    } else if(type==='order'){
      t.correct=[...dyn.querySelectorAll('.dyn-row input')].map(i=>i.value.trim()).filter(Boolean);
      if(t.correct.length<2) throw 'Нужно ≥2 элементов.';
      t.items=[...t.correct];
    } else if(type==='match'){
      t.pairs=[...dyn.querySelectorAll('.dyn-row')].map(r=>{ const [a,b]=r.querySelectorAll('input'); return {left:a.value.trim(),right:b.value.trim()}; }).filter(p=>p.left&&p.right);
      if(t.pairs.length<2) throw 'Нужно ≥2 пар.';
    } else if(type==='categorize'){
      t.categories=$('#ed-cats').value.split(',').map(s=>s.trim()).filter(Boolean);
      if(t.categories.length<2) throw 'Нужно ≥2 категорий.';
      t.items=[...dyn.querySelectorAll('.dyn-row')].map(r=>{ const ins=r.querySelectorAll('input'); const ci=+ins[1].value-1; return {text:ins[0].value.trim(),cat:t.categories[ci]}; }).filter(x=>x.text&&x.cat);
      if(t.items.length<2) throw 'Нужно ≥2 элементов с корректными категориями.';
    }
  }catch(err){ toast(String(err),'err'); return; }
  const i=state.custom.findIndex(x=>x.id===t.id);
  if(i>=0) state.custom[i]=t; else state.custom.push(t);
  persistCustom();
  toast(i>=0?'Задание обновлено.':'Задание добавлено.');
  clearEdForm(); renderEdList(); switchEdTab('list');
  if(state.topic) generatePractice();
}
function clearEdForm(){
  $('#ed-id').value=''; $('#ed-question').value=''; $('#ed-solution').value='';
  edFields();
}
function switchEdTab(name){
  $$('.ed-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.edtab===name));
  $$('.edtab').forEach(t=>t.classList.remove('active'));
  $('#edtab-'+name).classList.add('active');
}
function exportBank(cls){
  const bank={ class:cls, exported:new Date().toISOString(), sections:APP_DATA[cls].sections.map(s=>({title:s.title,topics:s.topics.map(t=>{
    const all=collectTopic(t);
    return {id:t.id,title:t.title,theory:t.theory,tasks:{easy:all.easy.map(stripUid),medium:all.medium.map(stripUid),hard:all.hard.map(stripUid)}};
  })}))};
  downloadJSON(bank,`bank_${cls}_class.json`);
}
function stripUid(t){ const c={...t}; delete c.uid; delete c.topicId; return c; }
function downloadJSON(obj,name){
  const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a'); a.href=url; a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
}
function importJSON(file){
  const reader=new FileReader();
  reader.onload=e=>{
    try{
      const data=JSON.parse(e.target.result);
      let added=0;
      const pushTask=(t,topicId,level)=>{
        if(!t||!t.question||!t.type) return;
        const nt={...t,id:'custom_'+Date.now()+'_'+(added++),topicId:topicId||t.topicId||'custom',level:level||t.level||'easy'};
        delete nt.uid;
        state.custom.push(nt);
      };
      if(Array.isArray(data)){ data.forEach(t=>pushTask(t)); }
      else if(data.sections){ // целый банк
        const cls=data.class;
        data.sections.forEach(sec=>sec.topics.forEach(top=>{
          // если тема существует — добавляем в неё; иначе создаём виртуальную привязку по id
          ['easy','medium','hard'].forEach(l=>(top.tasks?.[l]||[]).forEach(t=>pushTask(t,top.id,l)));
        }));
        if(cls && !APP_DATA[cls]) toast(`Класс ${cls} не встроен — задания привязаны к id тем.`,'warn');
      }
      else throw 0;
      persistCustom(); renderEdList();
      toast(`Импортировано ${added} заданий.`);
    }catch(err){ toast('Ошибка чтения JSON.','err'); }
  };
  reader.readAsText(file);
}

/* ================= калькулятор / доска ================= */
function initCalc(){
  const disp=$('#calc-display');
  let cur='0',prev=null,op=null,reset=false;
  const calc=(a,b,o)=>o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:(b!==0?a/b:'Ошибка');
  const press=v=>{
    if(v==='clear'){ cur='0';prev=null;op=null;reset=false; }
    else if(v==='equals'){ if(op&&prev!==null){ const r=calc(+prev,+cur,op); cur=typeof r==='number'?String(Math.round(r*1e10)/1e10):r; prev=null;op=null;reset=true; } }
    else if(['+','-','*','/'].includes(v)){ if(op&&prev!==null&&!reset){ const r=calc(+prev,+cur,op); cur=typeof r==='number'?String(Math.round(r*1e10)/1e10):r; } prev=cur;op=v;reset=true; }
    else { if(reset||cur==='Ошибка'){cur='0';reset=false;} if(v==='.'&&cur.includes('.'))return; cur=cur==='0'&&v!=='.'?v:cur+v; }
    disp.value=cur;
  };
  $$('#calculator .calc-btn').forEach(b=>b.onclick=()=>press(b.dataset.action||b.dataset.val));
}
function initBoard(){
  const canvas=$('#board-canvas'), ctx=canvas.getContext('2d'), panel=$('#board-panel'), B=state.board;
  const resize=()=>{
    const wrap=panel.querySelector('.bwrap');
    const r=wrap.getBoundingClientRect();
    if(r.width<10) return;
    const dpr=Math.min(devicePixelRatio||1,2);
    const w=Math.round(r.width*dpr), h=Math.round(r.height*dpr);
    if(canvas.width===w&&canvas.height===h) return;
    let copy=null;
    if(canvas.width>0){ copy=document.createElement('canvas'); copy.width=canvas.width; copy.height=canvas.height; copy.getContext('2d').drawImage(canvas,0,0); }
    canvas.width=w; canvas.height=h;
    canvas.style.width=r.width+'px'; canvas.style.height=r.height+'px';
    if(copy) ctx.drawImage(copy,0,0,w,h);
    B.undo=[];
  };
  const pos=e=>{ const r=canvas.getBoundingClientRect(); return {x:(e.clientX-r.left)*(canvas.width/r.width), y:(e.clientY-r.top)*(canvas.height/r.height)}; };
  const stroke=(x1,y1,x2,y2)=>{
    ctx.globalCompositeOperation=B.eraser?'destination-out':'source-over';
    ctx.strokeStyle=B.color; ctx.lineWidth=B.size*Math.min(devicePixelRatio||1,2);
    ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    ctx.globalCompositeOperation='source-over';
  };
  canvas.addEventListener('pointerdown',e=>{
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    try{ B.undo.push(ctx.getImageData(0,0,canvas.width,canvas.height)); if(B.undo.length>15)B.undo.shift(); }catch(_){}
    B.drawing=true; const p=pos(e); B.lx=p.x;B.ly=p.y;B.sx=p.x;B.sy=p.y;
    if(B.line) B.snap=ctx.getImageData(0,0,canvas.width,canvas.height);
    else stroke(p.x,p.y,p.x+.01,p.y+.01);
  });
  canvas.addEventListener('pointermove',e=>{
    if(!B.drawing) return; e.preventDefault();
    const p=pos(e);
    if(B.line){ ctx.putImageData(B.snap,0,0); stroke(B.sx,B.sy,p.x,p.y); }
    else { stroke(B.lx,B.ly,p.x,p.y); B.lx=p.x;B.ly=p.y; }
  });
  const stop=()=>{ B.drawing=false; B.snap=null; };
  canvas.addEventListener('pointerup',stop); canvas.addEventListener('pointercancel',stop);
  $$('#board-tools .sw').forEach(b=>b.onclick=()=>{ $$('#board-tools .sw').forEach(x=>x.classList.remove('on')); b.classList.add('on'); B.color=b.dataset.color; B.eraser=false; $('#btn-eraser').classList.remove('on'); });
  $$('#board-tools .sz').forEach(b=>b.onclick=()=>{ $$('#board-tools .sz').forEach(x=>x.classList.remove('on')); b.classList.add('on'); B.size=+b.dataset.size; });
  $('#btn-line-mode').onclick=()=>{ B.line=!B.line; $('#btn-line-mode').classList.toggle('on',B.line); };
  $('#btn-eraser').onclick=()=>{ B.eraser=!B.eraser; $('#btn-eraser').classList.toggle('on',B.eraser); };
  $('#btn-undo-board').onclick=()=>{ const img=B.undo.pop(); if(img) ctx.putImageData(img,0,0); };
  $('#btn-clear-board').onclick=()=>{ try{B.undo.push(ctx.getImageData(0,0,canvas.width,canvas.height));}catch(_){} ctx.clearRect(0,0,canvas.width,canvas.height); };
  $('#board-mode').onchange=e=>panel.classList.toggle('clean',e.target.value==='clean');
  $('#board-close').onclick=()=>panel.classList.add('hidden');
  window.addEventListener('resize',resize);
  window.__boardResize=resize;
}
function toggleBoard(){
  const p=$('#board-panel');
  p.classList.toggle('hidden');
  if(!p.classList.contains('hidden')) requestAnimationFrame(()=>window.__boardResize&&window.__boardResize());
}

/* ================= PWA ================= */
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault(); deferredPrompt=e;
  $('#btn-install').style.display='flex';
});
$('#btn-install')?.addEventListener('click',async()=>{
  if(!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt=null;
  $('#btn-install').style.display='none';
});
if('serviceWorker' in navigator && location.protocol!=='file:'){
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}

/* ================= события / старт ================= */
function bind(){
  $('#btn-home').onclick=e=>{ e.preventDefault(); showScreen('class'); renderHome(); };
  $$('[data-nav=home]').forEach(a=>a.onclick=e=>{ e.preventDefault(); showScreen('class'); renderHome(); });
  $$('[data-nav=themes]').forEach(a=>a.onclick=e=>{ e.preventDefault(); renderThemes($('#themes-search').value); showScreen('themes'); });
  $('#themes-search').oninput=e=>renderThemes(e.target.value);
  $$('#screen-tasks .tabs button').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
  $('#btn-new-tasks').onclick=()=>generatePractice();
  $('#btn-test').onclick=()=>startWork('test');
  $('#btn-control').onclick=()=>startWork('control');
  $('#btn-finish-control').onclick=finishWork;
  $('#btn-retry-work').onclick=()=>{ const m=state.lastReview?.title.startsWith('Контрольная')?'control':'test'; startWork(m); };
  $('#btn-back-to-themes').onclick=()=>{ renderThemes(); showScreen('themes'); };
  $('#btn-print').onclick=openPrint;
  $('#btn-print-work').onclick=openPrint;
  $('#btn-print-theory').onclick=()=>{ openPrint(); document.querySelector('input[name=ptype][value=theory]').checked=true; };
  $('#btn-print-result').onclick=()=>{ openPrint(); };
  $('#btn-do-print').onclick=doPrint;
  $('#btn-calc').onclick=()=>$('#calculator').classList.toggle('hidden');
  $('#btn-board').onclick=toggleBoard;
  $('#btn-board2').onclick=toggleBoard;
  $$('[data-close]').forEach(b=>b.onclick=()=>b.closest('.modal,.floating-panel')?.classList.remove('open')||b.closest('.floating-panel')?.classList.add('hidden'));
  $$('.modal').forEach(m=>m.addEventListener('click',e=>{ if(e.target===m&&m.id!=='modal-confirm') m.classList.remove('open'); }));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') $$('.modal.open').forEach(m=>{ if(m.id!=='modal-confirm') m.classList.remove('open'); }); });
  // редактор
  $$('.ed-tabs button').forEach(b=>b.onclick=()=>switchEdTab(b.dataset.edtab));
  $('#ed-type').onchange=edFields;
  $('#ed-save').onclick=saveEdForm;
  $('#ed-clear').onclick=clearEdForm;
  ['#ed-f-class','#ed-f-type'].forEach(s=>$(s).onchange=renderEdList);
  $('#ed-f-q').oninput=renderEdList;
  $('#ed-export-bank').onclick=()=>exportBank(+$('#ed-exp-class').value);
  $('#ed-export-custom').onclick=()=>downloadJSON(state.custom,'my_tasks.json');
  $('#ed-import').onclick=()=>$('#ed-file').click();
  $('#ed-file').onchange=e=>{ if(e.target.files[0]) importJSON(e.target.files[0]); e.target.value=''; };
  $('#ed-reset').onclick=async()=>{ if(await confirmDlg(`Удалить все ваши задания (${state.custom.length})?`)){ state.custom=[]; persistCustom(); renderEdList(); toast('Ваши задания удалены.','warn'); } };
  edFields();
}
document.addEventListener('DOMContentLoaded',()=>{
  // защита: если банк класса не загрузился — не падаем
  [5,6,7].forEach(c=>{ if(!APP_DATA[c]) APP_DATA[c]={sections:[]}; });
  const pills=$('#class-pills');
  [5,6,7].forEach(c=>{ const b=document.createElement('button'); b.textContent=c; b.dataset.cls=c; b.onclick=()=>{ state.cls=c; renderThemes(); showScreen('themes'); }; pills.appendChild(b); });
  bind(); initCalc(); initBoard(); renderHome();
  if(new URLSearchParams(location.search).get('admin')==='true') openEditor();
  if(localStorage.getItem('savedWork')) toast('Есть незавершённая работа — продолжите с главной.','warn');
});

/* ================= СЕКРЕТНЫЙ ДОСТУП К РЕДАКТОРУ =================
   5 быстрых кликов по логотипу >_ (или 5 нажатий "E" вне полей ввода)
   → PIN-модал. PIN по умолчанию 10110, меняется в редакторе.       */
(function(){
  const PIN_KEY='editorPin';
  const getPin=()=>localStorage.getItem(PIN_KEY)||'101';
  let taps=0, tapTimer=null, unlocked=false;

  function secretTap(){
    taps++;
    clearTimeout(tapTimer);
    tapTimer=setTimeout(()=>{taps=0;},1600);
    if(taps>=5){ taps=0; requestAccess(); }
  }
  function requestAccess(){
    if(unlocked){ openEditor(); return; }
    $('#pin-input').value='';
    $('#pin-error').textContent='';
    openModal('#modal-pin');
    setTimeout(()=>$('#pin-input').focus(),60);
  }
  function tryPin(){
    if($('#pin-input').value.trim()===getPin()){
      unlocked=true;
      closeModal('#modal-pin');
      toast('🔓 Режим учителя включён');
      openEditor();
    } else {
      $('#pin-error').textContent='✗ неверный PIN';
      $('#pin-input').value='';
      $('#pin-input').focus();
    }
  }

  document.addEventListener('DOMContentLoaded',()=>{
    // логотип: считаем клики, но переход на главную не ломаем
    const logo=$('#secret-logo');
    if(logo) logo.addEventListener('click',secretTap);

    // клавиатурный вариант: 5 раз "E"/"У" вне полей ввода
    let keys=0,keyTimer=null;
    document.addEventListener('keydown',e=>{
      if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
      if(e.key==='Enter' && $('#modal-pin').classList.contains('open')){ tryPin(); return; }
      if(e.key.toLowerCase()==='e'||e.key.toLowerCase()==='у'){
        keys++; clearTimeout(keyTimer); keyTimer=setTimeout(()=>{keys=0;},1600);
        if(keys>=5){ keys=0; requestAccess(); }
      }
    });

    $('#pin-ok').onclick=tryPin;

    // смена PIN
    const setBtn=$('#ed-set-pin');
    if(setBtn) setBtn.onclick=()=>{
      const v=$('#ed-new-pin').value.trim();
      if(v.length<4){ toast('PIN должен быть не короче 4 символов.','warn'); return; }
      localStorage.setItem(PIN_KEY,v);
      $('#ed-new-pin').value='';
      toast('🔑 PIN изменён.');
    };
    // выход из режима учителя
    const lockBtn=$('#ed-lock');
    if(lockBtn) lockBtn.onclick=()=>{
      unlocked=false;
      closeModal('#modal-editor');
      toast('🔒 Редактор закрыт.');
    };
    // закрытие модала редактора тоже сбрасывает разблокировку
    $('#modal-editor').addEventListener('click',e=>{
      if(e.target===$('#modal-editor')) unlocked=false;
    });
    $$('#modal-editor [data-close]').forEach(b=>b.addEventListener('click',()=>{unlocked=false;}));

    // ?admin=true теперь тоже требует PIN
    if(new URLSearchParams(location.search).get('admin')==='true') requestAccess();
  });
})();