import { lessons } from './course.js';
import { signs, byCode } from './signs.js';

export function initial() {
  return {version:1, level:0, favSigns:[], favLessons:[], scores:{}, drafts:{}, cards:{},
    practice:{count:0,correct:0}, days:[], name:'', large:false};
}
export function localDay(d=new Date()) {
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
}
export function streak(days, today=new Date()) {
  const d=new Date(today);
  const study=new Set(days);
  if (!study.has(localDay(d))) d.setDate(d.getDate()-1);
  let length=0;
  while(study.has(localDay(d))) {
    length++;
    d.setDate(d.getDate()-1);
  }
  return length;
}
export function recordDay(state) {
  const date = localDay();
  if (!state.days.includes(date)) state.days.push(date);
}
export function shuffle(items) {
  const copy = items.slice();
  for(let i=copy.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}
export function scrambled(parts) {
  const copy=shuffle(parts);
  if(copy.every((p,i)=>p===parts[i])) copy.push(copy.shift());
  return copy;
}
export const completed = (s,l) => (s.scores[l.id] || 0) >= 3;
export const courseAt = i => lessons.filter(l=>l.level===i);
export function nextLesson(s,level=s.level) {
  const list=courseAt(level);
  return list.find(l=>s.drafts[l.id]) ?? list.find(l=>!completed(s,l));
}
export function xp(s) {
  return Object.values(s.scores).reduce((a,b)=>a+5*b,0) + s.practice.correct*2 +
    Object.values(s.cards).reduce((a,c)=>a+c.box*2,0);
}
export function endLesson(state,id,score) {
  const before = xp(state);
  state.scores[id]=Math.max(score,state.scores[id]||0);
  delete state.drafts[id];
  recordDay(state);
  return xp(state)-before;
}
export const intervals = [0,1,3,7,14,30];
export function schedule(card,known,today=new Date()) {
  const box = known ? Math.min((card?.box || 0)+1, intervals.length-1) : 0;
  const when= new Date(today);
  when.setDate(when.getDate()+intervals[box]);
  return {box, due:localDay(when)};
}
export const dueSigns = (s,today=localDay()) => signs.filter(g=>s.cards[g.id]?.due<=today);
export function deck(s,source) {
  if(source==='marked') return signs.filter(g=>s.favSigns.includes(g.id));
  if(source==='due') return dueSigns(s);
  if(source==='new') return signs.filter(g=>!s.cards[g.id]);
  if(source==='all') return signs;
  return signs.filter(g=>g.family===Number(source));
}
export function signQuiz(pool,write=false) {
  return shuffle(pool).slice(0,10).map((g,index)=>{
    const reverse = !write && index%2===1;
    const field = reverse ? 'glyph':'value';
    const prompt = write ? 'Translittère ce signe.' : reverse ?
      'Quel signe a pour valeur « '+g.value+' » dans le dictionnaire ?' : 'Quelle est la valeur de ce signe dans le dictionnaire ?';
    const others=shuffle(signs.filter(s=>s.family===g.family && s.value!==g.value));
    const distractors=[...new Set(others.map(s=>s[field]))].slice(0,2);
    return { type:write?'write':'choice', prompt, sample:reverse?'':g.glyph, answer:g[field],
      options:[g[field],...distractors], explanation:g.id+' · '+g.name+'. '+g.note, sign:g.id };
  });
}
export function matches(q,answer) {
  if(q.type==='write') return String(answer).trim().toLowerCase().normalize('NFC')===q.answer.toLowerCase().normalize('NFC');
  return q.answer===answer;
}
export function filterSigns(pool, input) {
  const clean = text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  const key=input.toLowerCase().trim().normalize('NFC');
  if(!key) return pool;
  const strong = pool.filter(g=>g.id.toLowerCase()===key || g.value.toLowerCase()===key || g.glyph===key);
  const weak=pool.filter(g=>!strong.includes(g) && clean([g.id,g.name,g.value,g.note].join(' ')).includes(clean(key)));
  return (key.length===1 && strong.length) ? strong : strong.concat(weak);
}

// Une sauvegarde importée ne peut fournir ni balisage, ni contenu de cours.
export function parseBackup(text) {
  const data=JSON.parse(text);
  const valid=(ok)=>{ if(!ok) throw Error('Sauvegarde Sesh invalide.'); };
  const integer=(n,max=1e8)=>Number.isInteger(n) && n>=0 && n<=max;
  const isID=k=>integer(Number(k),lessons.length-1) && String(Number(k))===k;
  const isSign=k=>typeof k==='string' && Object.hasOwn(byCode,k);
  const isDay=s=>typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  valid(data?.version===1 && integer(data.level,3) && typeof data.name==='string' && data.name.length<=30);
  const s=initial();
  s.level=data.level;
  s.name=data.name;
  s.large=data.large===true;
  for(const [k,check] of [['favSigns',isSign],['favLessons',n=>integer(n,lessons.length-1)],['days',isDay]]) {
    valid(Array.isArray(data[k]) && data[k].every(check));
    s[k]=[...new Set(data[k])];
  }
  for(const [id,n] of Object.entries(data.scores)) {
    valid(isID(id) && integer(n,4)); s.scores[id]=n;
  }
  for(const [id,c] of Object.entries(data.cards)) {
    valid(isSign(id) && integer(c.box,5) && isDay(c.due));
    s.cards[id]={box:c.box,due:c.due};
  }
  for(const [id,d] of Object.entries(data.drafts)) {
    valid(isID(id) && Array.isArray(d.results) && d.results.length<=4 && d.results.every(v=>typeof v==='boolean'));
    s.drafts[id]={results:d.results, feedback:d.feedback===true && d.results.length>0};
    valid(d.results.length<4 || s.drafts[id].feedback);
  }
  const {count,correct}=data.practice;
  valid(integer(count) && integer(correct,count));
  s.practice={count,correct};
  return s;
}

