import { lessons, levels } from './course.js';
import { signs, families, byCode, byGlyph } from './signs.js';
import { icon as i, rank } from './icons.js';
import { createWorkshop, workshopLink, workshopProgress } from './atelier.js';
import { initial, parseBackup, recordDay, localDay, streak, xp, completed, courseAt, nextLesson,
  endLesson, dueSigns, schedule, deck, filterSigns, shuffle, scrambled, matches, signQuiz } from './engine.js';

const $ = s=>document.querySelector(s);
const main = $('#main'), modal=$('#modal');
const storageKey='sesh:course:v1';
let state=initial(), blocked=false, toastTimer;
let quiz=null, review=null, libraryFilter='all', term='', favPage='lessons';
const html = text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function warn(message) {
  $('#warning').innerHTML=`<div class="notice">${i('info')} ${message}</div>`;
}
try {
  const saved=localStorage.getItem(storageKey);
  if(saved) state=parseBackup(saved);
} catch {
  blocked=true;
  warn('La sauvegarde locale est indisponible. Tu peux exporter ta progression dans les paramètres.');
}
function save() {
  if(blocked) return;
  try { localStorage.setItem(storageKey,JSON.stringify(state)); }
  catch {
    warn('Sauvegarde locale impossible. Pense à exporter ta progression dans les paramètres.');
  }
}
function toast(text) {
  clearTimeout(toastTimer);
  const el=$('#toast');
  el.textContent=text;
  el.classList.add('visible');
  toastTimer=setTimeout(()=>el.classList.remove('visible'),2700);
}
const plural=(n,s,ending='s')=>n+' '+s+(n>1?ending:'');
const btn=(action,label,cls='primary',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${label}</button>`;
const clickIcon=(action,ico,label,cls='round',attrs='')=>btn(action,i(ico),cls,`title="${label}" aria-label="${label}" ${attrs}`);
const link=(to,label,cls='primary')=>`<a href="#${to}" class="${cls}">${label}</a>`;
const line=(n,max)=>`<span class="meter" aria-hidden="true"><span style="width:${100*n/max}%"></span></span>`;
const art=(index)=>`<span class="art a${index}" style="--x:${(index%3)*50}%;--y:${Math.floor(index/3)*50}%" aria-hidden="true"></span>`;
const menu=[
  ['parcours','map','Mon parcours'],
  ['atelier','museum','Atelier de lecture'],
  ['dictionnaire','book','Dictionnaire'],
  ['entrainement','target','Entraînement'],
  ['revisions','layers','Révisions'],
  ['favoris','mark','Mes favoris'],
  ['progression','chart','Ma progression'],
  ['ressources','help','Ressources'],
  ['parametres','gear','Paramètres']
];
const current=()=>location.hash.slice(1).split('/');
const workshop=createWorkshop({main,modal,popup,inscription,breadcrumbs,btn,link,line,save,layout});
function layout(view,title) {
  const n=streak(state.days);
  const tab=menu.find(x=>x[0]===view) || menu[0];
  const nav=([to,ico,label])=>`<a href="#${to}" ${to===tab[0]?'aria-current="page"':''}>${i(ico,21)}${label}${to==='revisions'&&dueSigns(state).length?`<b class="bubble">${dueSigns(state).length}</b>`:''}</a>`;
  document.title=(title||tab[2])+' · Sesh';
  document.body.classList.toggle('large',state.large);
  $('#side').innerHTML=`<div class="brandbox"><a class="brand" href="#parcours"><img src="./assets/eye.svg" alt="" width="50" height="44">Sesh</a>
    ${clickIcon('menu-close','x','Fermer le menu','round mobile')}</div>
    <nav aria-label="Apprentissage">${menu.slice(0,7).map(nav).join('')}</nav>
    <div class="bank"></div>
    <nav class="bottom" aria-label="Aide et réglages">${menu.slice(7).map(nav).join('')}</nav>`;
  $('#head').innerHTML=`<div class="titlebar">${clickIcon('menu','menu','Ouvrir le menu','mobile round','aria-controls="side" aria-expanded="false"')}
    <h1>${tab[2]}</h1></div>
    <div class="stats"><a href="#progression" title="Série de jours d’étude">${i('flame',23)}<b>${n}<span> ${n>1?'jours':'jour'}</span></b></a>
    <span class="divider"></span><a href="#progression" title="Points d’expérience">${i('bolt',22)}<b>${xp(state)} XP</b></a>
    <a class="avatar" href="#parametres" aria-label="Mon profil" title="${html(state.name||'Mon profil')}">${state.name?html([...state.name][0].toUpperCase()):art(6)}</a></div>`;
}
function toggleMenu(show) {
  document.body.classList.toggle('opened',show);
  const opener=$('[data-action="menu"]');
  opener?.setAttribute('aria-expanded',String(show));
  if(show) $('#side [data-action="menu-close"]').focus();
  else if(opener?.offsetWidth) opener.focus();
}
const textures=['𓈖 𓏏 𓆣 𓋴 𓁹 𓍢 𓆼 𓋹 𓇳 𓆑 𓊪 𓌳 𓃀','𓆑 𓈖 𓇳 𓀀 𓅭 𓄤 𓊵 𓉐 𓋴 𓅱 𓊹 𓁹 𓎟'];
function star(kind,id) {
  const isMarked=(kind==='sign'?state.favSigns:state.favLessons).includes(id);
  const label=isMarked?'Retirer des favoris':'Ajouter aux favoris';
  return btn('star',i('mark',18,isMarked),'bookmark'+(isMarked?' marked':''),`aria-label="${label}" title="${label}" aria-pressed="${isMarked}" data-kind="${kind}" data-id="${id}"`);
}
function cards(list) {
  return `<div class="lessons">${list.map(l=>{
    const done=completed(state,l), ongoing=state.drafts[l.id];
    const label=done?'Validée':ongoing?'En cours':state.scores[l.id]!==undefined?'À revoir':'';
    return `<article class="lesson">
      <a href="#lecon/${l.id+1}">
        <div class="cover tone${l.number}">
          <div class="pattern" aria-hidden="true"><span>${textures[l.number%2]}</span><span>${textures[1-l.number%2]}</span></div>
          ${art(l.art)}
          ${label?`<span class="status">${done?i('check',15):''}${label}</span>`:''}
        </div>
        <div class="detail">
          <div class="eyebrow">${current()[0]==='favoris'?levels[l.level].name+' · ':''}Leçon ${l.number}</div>
          <h3>${l.title}</h3>
          <div class="meta">${i('clock',16)} ${l.minutes} min <em></em> ${i('layers',16)} ${l.questions.length} exercices</div>
        </div>
      </a>${star('lesson',l.id)}
    </article>`;
  }).join('')}</div>`;
}
function home() {
  const lv=state.level, level=levels[lv], list=courseAt(lv);
  const count=list.filter(l=>completed(state,l)).length, next=nextLesson(state);
  const cta=!next?'Niveau suivant':state.drafts[next.id]?'Reprendre la leçon':count?'Continuer le parcours':lv?'Commencer le niveau':'Commencer le parcours';
  main.innerHTML=`<section class="hero">
    <div class="overline"><span class="ornament"></span>Niveau ${lv+1} <em></em> ${level.name}</div>
    <h2>${level.title}</h2><p>${level.desc}</p>
    ${next?link('lecon/'+(next.id+1)+(state.drafts[next.id]?'/exercices':''),i('play',17,true)+cta):
      lv<3?btn('level',i('play',17,true)+cta,'primary',`data-id="${lv+1}"`):link('progression',i('trophy')+'Voir mon bilan')}
  </section>
  <div class="levels"><div class="switch" role="group" aria-label="Niveau de difficulté">
    ${levels.map((x,j)=>btn('level',rank(j)+x.name,'level'+(j===lv?' active':''),`data-id="${j}" aria-pressed="${j===lv}"`)).join('')}
  </div>
  <a href="#progression" class="completion" title="Progression du niveau">${line(count,6)}<span>${count}/6 leçons</span></a></div>
  <section aria-label="Leçons du niveau ${lv+1}">${cards(list)}</section>
  ${workshopLink(state,lv)}`;
}
const isGlyph=s=>/[\u{13000}-\u{1342f}]/u.test(s);
function inscription(raw, interactive=false) {
  if(!raw) return '';
  const sign=c=>interactive&&byGlyph[c]?btn('sign',c,'glyph-btn',`data-id="${byGlyph[c].id}" title="${byGlyph[c].name} · ${byGlyph[c].id}" aria-label="${byGlyph[c].name}, fiche ${byGlyph[c].id}"`):c;
  const group=g=>`<span class="cluster">${g.split('/').map(row=>`<span>${[...row].map(sign).join('')}</span>`).join('')}</span>`;
  const row=s=>`<span class="glyph-line">${s.split(' ').map(group).join('')}</span>`;
  return `<div class="inscription${raw.startsWith('~')?' mirror':''}${raw.startsWith('@')?' cartouche':''}${[...raw].length>8?' long':''}">${raw.replace(/^[~@]/,'').split('|').map(row).join('')}</div>`;
}
const answerText=s=>isGlyph(s)?`<span class="glyph">${s}</span>`:html(s);
function breadcrumbs(back,title,extra='') {
  return `<div class="crumb">${link(back,title,'text-btn')}${extra?`<span> / </span>${extra}`:''}</div>`;
}
function lessonView(l) {
  const draft=state.drafts[l.id];
  main.innerHTML=`<div class="reading">
    ${breadcrumbs('parcours','Tous les niveaux',levels[l.level].name+' · Leçon '+l.number+' sur 6')}
    <article class="paper lesson-page">
      <div class="heading"><h2>${l.title}</h2>${star('lesson',l.id)}</div>
      <p class="lead">${l.intro}</p>
      <div class="sample tone${l.number}">
        ${inscription(l.sample,true)}
        ${l.id===0?btn('mirror',i('flip',17)+'Inverser le sens','soft','aria-pressed="false"'):''}
        <p id="caption">${l.caption}</p>
      </div>
      <div class="hint">${i('info',16)} Sélectionne un signe pour ouvrir sa fiche.</div>
      ${l.id===23?'<details class="solution"><summary>Afficher la lecture et la traduction</summary>':'<h3>'+(l.level<2?'Comment lire ce groupe ?':'Analyse de la lecture')+'</h3>'}
      <p>${l.method}</p><p>${l.example}</p>
      ${l.id===23?'</details>':''}
      ${l.id===18?'<a class="source" href="https://www.metmuseum.org/art/collection/search/557076" target="_blank" rel="noopener noreferrer">Observer le scarabée du Metropolitan Museum of Art</a>':''}
      ${l.id===23?link('ressources','Comparer avec les stèles du musée','source'):''}
      <footer><span class="meta">${i('layers',18)} 4 exercices ${state.scores[l.id]!==undefined?'· Record '+state.scores[l.id]+'/4':''}</span>
      ${link('lecon/'+(l.id+1)+'/exercices',i('play',16,true)+(draft?'Reprendre les exercices':'Faire les exercices'))}</footer>
    </article></div>`;
}
function popup(title,body,cls='') {
  modal.className=cls;
  modal.innerHTML=`<div class="heading"><h2 id="modal-title">${title}</h2>${clickIcon('close','x','Fermer')}</div>${body}`;
  if(!modal.open) modal.showModal();
}
function signPopup(s) {
  popup(s.name,`<div class="signinfo">
    <div class="sample tone2"><span class="glyph">${s.glyph}</span>${star('sign',s.id)}</div>
    <div class="eyebrow">${s.id} · ${families[s.family]}</div>
    <h3>${s.value}</h3>
    <p>${s.note}</p>
    <small>Une valeur courante est indiquée. La lecture dépend du contexte.</small>
    </div>`);
}
function tiles(pool) {
  return `<div class="signs">${pool.map(s=>`<article class="tile">
    ${btn('sign',`<small>${s.id}</small><span class="glyph">${s.glyph}</span><strong>${s.value}</strong><span>${s.name}</span>`,'sign-open',`data-id="${s.id}"`)}
    ${star('sign',s.id)}</article>`).join('')}</div>`;
}
function libraryResults() {
  const result=filterSigns(deck(state,libraryFilter),term);
  $('#results').innerHTML=`<p aria-live="polite" class="muted">${plural(result.length,'signe')} sur ${signs.length}</p>${result.length?tiles(result):empty('Aucun signe trouvé','Essaie « chouette », « G17 » ou un signe collé dans le champ de recherche.',btn('clear','Effacer les filtres','soft'))}`;
}
function dictionary() {
  main.innerHTML=`<p class="sub">Recherche un signe par dessin, nom, translittération ou code Gardiner.</p>
    <div class="filters"><label class="query">${i('search',21)}<input type="search" id="search" value="${html(term)}" aria-label="Rechercher un signe" placeholder="Chouette, G17, nfr…"></label>
    <div class="select"><select id="family" aria-label="Famille de signes">${[['all','Toutes les familles'],...families.map((f,j)=>[j,f]),['marked','Mes favoris']].map(([key,name])=>`<option value="${key}" ${key==libraryFilter?'selected':''}>${name}</option>`).join('')}</select>${i('down',18)}</div></div>
    <div id="results"></div>`;
  libraryResults();
}
function empty(title,body,button) {
  return `<section class="paper empty">${art(3)}<h2>${title}</h2><p>${body}</p>${button}</section>`;
}
function favorites() {
  const which=favPage==='lessons';
  main.innerHTML=`<div class="levels compact"><div class="switch">
    ${btn('fav-page',i('book')+'Leçons ('+state.favLessons.length+')','level'+(which?' active':''),'data-id="lessons"')}
    ${btn('fav-page',i('cards')+'Signes ('+state.favSigns.length+')','level'+(which?'':' active'),'data-id="signs"')}</div>
    ${state.favSigns.length&&!which?btn('deck','Réviser mes signes','soft','data-id="marked"'):''}</div>
    ${which?(state.favLessons.length?cards(state.favLessons.map(id=>lessons[id])):empty('Tes leçons favorites','Utilise le marque-page sur une leçon pour la retrouver ici.',link('parcours','Parcourir les leçons'))):
      (state.favSigns.length?tiles(state.favSigns.map(id=>byCode[id])):empty('Tes signes favoris','Ajoute des signes depuis le dictionnaire pour créer ton propre paquet de révision.',link('dictionnaire','Ouvrir le dictionnaire')))}`;
}
function mode(icon,title,desc,action) {
  return `<article class="paper mode"><div class="circle">${i(icon,26)}</div><h3>${title}</h3><p>${desc}</p>${action}</article>`;
}
function training() {
  main.innerHTML=`<p class="sub">Choisis un exercice libre. Chaque bonne réponse rapporte 2 XP, sans modifier tes scores de leçon.</p>
    <div class="modes">
    ${mode('target','Reconnaître les signes','Associe chaque signe à sa valeur et retrouve le bon signe parmi trois propositions.',btn('train','Démarrer · 10 questions','primary','data-id="lecture"'))}
    ${mode('pen','Écrire les sons','Saisis la translittération de signes à une, deux ou trois consonnes avec le clavier égyptologique.',btn('train','Démarrer · 10 questions','primary','data-id="ecriture"'))}
    ${mode('book','Quiz par niveau','Rassemble huit exercices tirés des leçons de ton choix.',
       `<div class="select"><select aria-label="Niveau du quiz" id="quizLevel">${levels.map((x,j)=>`<option value="${j}" ${j===state.level?'selected':''}>${x.name}</option>`).join('')}</select>${i('down',18)}</div>${btn('train','Démarrer · 8 questions','primary','data-id="mix"')}`)}
    </div>`;
}
function practice(mode) {
  const written=mode==='ecriture', mixed=/^[0-3]$/.test(mode);
  const title=mixed?'Quiz '+levels[mode].name.toLowerCase():written?'Écrire les sons':'Reconnaître les signes';
  const qs=mixed?shuffle(courseAt(Number(mode)).flatMap(l=>l.questions)).slice(0,8):signQuiz(signs.filter(s=>s.family<3),written);
  beginQuiz(qs,title,null);
}
function beginQuiz(questions,title,lesson) {
  const d=lesson && state.drafts[lesson.id];
  quiz={lesson,title,questions,results:d?.results.slice()||[],feedback:d?.feedback||false, selected:[], pick:null};
  prepareQ();
}
function prepareQ() {
  const q=quiz.questions[quiz.results.length-Number(quiz.feedback)];
  quiz.pick=null;
  quiz.selected=[];
  quiz.options=q.type==='order'?scrambled(q.parts):shuffle(q.options);
  renderQ();
}
function renderQ() {
  const {lesson:l,questions,results,feedback,options,selected,pick}=quiz;
  const index=results.length-Number(feedback), q=questions[index];
  const ok=results[index], disable=feedback?'disabled':'';
  let controls='';
  if(q.type==='choice'){
    controls=`<div class="options ${isGlyph(q.answer)?'glyph-options':''}">${options.map((s,n)=>{
      const result=feedback?(s===q.answer?' right':pick===s?' wrong':''):'';
      return btn('choose',answerText(s)+(result?i(s===q.answer?'check':'x',18):''),'option'+result,`data-id="${n}" ${disable}`);
    }).join('')}</div>`;
  } else if(q.type==='order') {
    controls=`<p class="smalltip">Sélectionne les éléments dans l’ordre. Touche un élément choisi pour le retirer.</p>
      <div class="arranged">${selected.map((n,j)=>btn('unpart',answerText(options[n]),'chip',`data-id="${j}" ${disable}`)).join('')}
        ${Array.from({length:options.length-selected.length},()=>'<span class="slot"></span>').join('')}</div>
      <div class="pieces">${options.map((s,n)=>btn('part',answerText(s),'chip',`data-id="${n}" ${selected.includes(n)||feedback?'disabled':''}`)).join('')}</div>
      ${!feedback?btn('verify','Vérifier','primary',selected.length===options.length?'':'disabled'):''}`;
  } else {
    controls=`<form id="typing">
      <input id="trans" value="${html(pick||'')}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="20" placeholder="Ta translittération" aria-label="Ta translittération" required ${disable}>
      ${feedback?'':`<div class="keyboard">${[...'ꜣꜥḥḫẖšṯḏ'].map(c=>btn('key',c,'chip',`data-id="${c}"`)).join('')}</div>
      <button class="primary" type="submit">Vérifier</button>`}
    </form>`;
  }
  main.innerHTML=`<div class="reading">
    ${breadcrumbs(l?'lecon/'+(l.id+1):'entrainement',l?'Revoir la leçon':'Entraînement',quiz.title)}
    <div class="paper exercise">
      <div class="exercise-head"><span class="eyebrow">Exercice ${index+1} sur ${questions.length}</span>${line(index+Number(feedback),questions.length)}</div>
      <h2>${q.prompt}</h2>${q.sample?`<div class="sample tone2">${inscription(q.sample)}</div>`:''}
      ${controls}
      ${feedback?`<div class="correction ${ok?'positive':'negative'}" role="status"><b>${i(ok?'check':'info',20)} ${ok?'Bonne réponse !':'À retenir'}</b>
         ${!ok?`<div>Réponse attendue · <strong>${answerText(q.answer)}</strong></div>`:''}
         <p>${q.explanation}</p></div>
         ${btn('continue',index===questions.length-1?'Voir le résultat':'Exercice suivant')}`:''}
    </div></div>`;
}
function evaluate(answer) {
  if(!quiz||quiz.feedback) return;
  const q=quiz.questions[quiz.results.length];
  const correct=matches(q,answer);
  quiz.pick=answer; quiz.feedback=true;
  quiz.results.push(correct);
  if(!quiz.lesson) {
    state.practice.count++;
    if(correct) state.practice.correct++;
  }
  recordDay(state);
  persistQuiz();
  renderQ();
  $('[data-action="continue"]').focus({preventScroll:true});
  $('.correction').scrollIntoView({block:'nearest'});
  $('[data-action="continue"]').scrollIntoView({block:'nearest'});
}
function persistQuiz() {
  if(quiz.lesson) state.drafts[quiz.lesson.id]={results:quiz.results.slice(),feedback:quiz.feedback};
  save();
}
function finishQuiz() {
  const {lesson:l,results,title,questions}=quiz;
  const count=results.filter(Boolean).length;
  const success=l?count>=3:count>=results.length*.75;
  const points=l?endLesson(state,l.id,count):count*2;
  const next=l && (nextLesson(state,l.level)||lessons.find(x=>!completed(state,x)));
  save();
  layout(l?'parcours':'entrainement',title);
  const missed=questions.filter((_,index)=>!results[index]);
  main.innerHTML=`<div class="reading">
    <article class="paper summary">
      ${art(success?5:1)}
      <div class="eyebrow">${title}</div>
      <h2>${l?(success?'Leçon validée !':'Encore un peu de pratique'):count===results.length?'Sans faute !':'Entraînement terminé'}</h2>
      <p class="result">${count} / ${results.length} <span>+${points} XP</span></p>
      <p>${l?(success?'Ton meilleur résultat est enregistré.':'Trois bonnes réponses sont nécessaires pour valider la leçon. Ton meilleur score est conservé.'):'Les résultats sont disponibles dans ta progression.'}</p>
      <div class="actions">
        ${l?(success?(next?link('lecon/'+(next.id+1),next.level!==l.level?'Changer de niveau':'Leçon suivante'):link('progression','Voir mon parcours terminé')):link('lecon/'+(l.id+1),'Relire la leçon')):''}
        ${btn('retry','Recommencer',success&&l?'secondary':'primary')}
        ${link(l?'parcours':'entrainement',l?'Mon parcours':'Autres exercices','text-btn')}</div>
      ${missed.length?`<section class="recap"><h3>Points à revoir</h3>${missed.map(q=>`<div><b>${q.prompt}</b>
      <p>${answerText(q.answer)} · ${q.explanation}</p></div>`).join('')}</section>`:''}
    </article></div>`;
  quiz=null;
}
function reviews() {
  const due=dueSigns(state), fresh=deck(state,'new'), fav=state.favSigns.length;
  const next=Object.values(state.cards).map(x=>x.due).filter(d=>d>localDay()).sort()[0];
  const future=next?new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'long'}).format(new Date(next+'T12:00')):'';
  main.innerHTML=`<p class="sub">Regarde le signe, retrouve sa valeur de mémoire puis retourne la carte pour vérifier.</p>
    <div class="review-banner paper"><div>${art(1)}</div><div><h2>${due.length?plural(due.length,'carte')+' à revoir':next?'Révisions à jour':'Tes premières cartes'}</h2>
    <p>${due.length?'Ces signes sont arrivés à leur date de révision.':next?'Prochain rendez-vous le '+future+'. Tu peux aussi travailler librement.':'Commence par les unilitères. Les cartes reviendront selon tes réponses.'}</p>
    ${btn('deck',due.length?'Réviser maintenant':next?'Réviser librement':'Commencer les révisions','primary',`data-id="${due.length?'due':next?'all':'0'}"`)}</div></div>
    <h2 class="section-title">Paquets de cartes</h2>
    <div class="packs">${[...families.map((x,k)=>[k,x,deck(state,k).length]),['marked','Mes favoris',fav],['new','Signes inédits',fresh.length],['all','Tous les signes',signs.length]].map(([k,name,n])=>
       btn('deck',i(k==='marked'?'mark':'layers',21)+`<span>${name}</span><small>${plural(n,'carte')}</small>`,'pack',`data-id="${k}" ${n?'':'disabled'}`)).join('')}</div>
    <details class="paper"><summary>Comment fonctionne la révision espacée ?</summary><p>Une séance propose jusqu’à dix cartes. « À revoir » replace la carte dans les révisions du jour. Pour une carte retenue, le délai passe à 1, 3, 7, 14 puis 30 jours. Les cartes à revoir sont prioritaires.</p></details>`;
}
function newDeck(source) {
  const due=new Set(dueSigns(state).map(s=>s.id));
  const priority=g=>due.has(g.id)?0:!state.cards[g.id]?1:2;
  const list=shuffle(deck(state,source)).sort((a,b)=>priority(a)-priority(b)).slice(0,10);
  if(!list.length){go('revisions');return;}
  review={list,index:0,known:0,show:false,source};
  showFlash();
}
function showFlash() {
  const {list,index,known,show,source}=review;
  const s=list[index];
  if(!s){
    layout('revisions');
    main.innerHTML=`<article class="paper summary reading">${art(5)}
      <h2>Séance terminée</h2><p>Cartes retenues · ${known} / ${list.length}</p>
      <p>${dueSigns(state).length?plural(dueSigns(state).length,'carte')+' à revoir aujourd’hui.':'Tu es à jour pour aujourd’hui.'}</p>
      <div class="actions">${link('revisions','Voir les paquets')}
      ${dueSigns(state).length?btn('deck','Revoir les cartes difficiles','secondary','data-id="due"'):''}</div></article>`;
    review=null; return;
  }
  const label=families[source]||({new:'Signes inédits',all:'Tous les signes',due:'À revoir',marked:'Mes favoris'})[source];
  main.innerHTML=`<div class="reading flashpage">
    ${breadcrumbs('revisions','Tous les paquets',label)}
    <div class="exercise-head"><span class="eyebrow">Carte ${index+1} sur ${list.length}</span>${line(index,list.length)}</div>
    <div class="paper flash">${star('sign',s.id)}
    <button class="flip-card" data-action="flip" title="${show?'Masquer la réponse':'Afficher la réponse'}">
        <span class="glyph">${s.glyph}</span>
        ${show?`<strong>${s.value}</strong><b>${s.name} · ${s.id}</b><span>${s.note}</span>`:
         `<b>${s.family===4?'Que précise ce signe ?':'Quelle est la valeur de ce signe ?'}</b><span class="primary">${i('flip',18)} Retourner la carte</span>`}
    </button></div>
    ${show?`<div class="actions">${btn('rate',i('rotate',18)+'À revoir','secondary','data-id="0"')+btn('rate',i('check',18)+'Retenu','primary','data-id="1"')}</div>`:''}
  </div>`;
}
function progress() {
  const done=lessons.filter(l=>completed(state,l)).length;
  const pct=state.practice.count?Math.round(state.practice.correct*100/state.practice.count)+' %':'—';
  main.innerHTML=`<p class="sub">Une leçon est validée à partir de trois bonnes réponses sur quatre. Ton meilleur score est conservé.</p>
    <div class="metrics">${[['book',done+' / '+lessons.length,'Leçons validées'],['layers',Object.keys(state.cards).length+' / '+signs.length,'Cartes étudiées'],
       ['target',pct,'Réussite en entraînement'],['flame',streak(state.days),'Jours de suite']].map(([ic,v,name])=>`<div class="paper"><div>${i(ic,24)}<b>${v}</b></div>${name}</div>`).join('')}</div>
    <h2 class="section-title">Résultats par niveau</h2>
    ${levels.map((level,j)=>{
      const list=courseAt(j), n=list.filter(l=>completed(state,l)).length;
      return `<details class="paper breakdown" ${j===state.level?'open':''}>
        <summary>${rank(j)} ${level.name} ${line(n,6)} <span>${n}/6</span>${i('down',18)}</summary>
        ${list.map(l=>link('lecon/'+(l.id+1),`<span>${l.title}</span><b>${state.scores[l.id]!==undefined?state.scores[l.id]+'/4':state.drafts[l.id]?'En cours':'—'}</b>`,'result-line')).join('')}</details>`;
    }).join('')}
    ${workshopProgress(state,line)}
    <details class="paper"><summary>Comment sont comptés les points et les jours ?</summary>
    <p>Les points d’expérience (XP) reflètent tes meilleurs scores en leçon et en atelier (5 par réponse juste), tes réponses correctes en entraînement (2 par réponse) et la mémorisation actuelle des cartes (2 par palier, jusqu’à 10 par carte). Une carte à réapprendre revient à zéro.</p>
    <p>Ta série augmente les jours où tu réponds à un exercice ou évalues une carte. Tu as étudié pendant ${plural(state.days.length,'jour')} et répondu à ${plural(state.practice.count,'question')} en entraînement libre.</p></details>`;
}
function sources() {
  const sources=[
    ['University College London','Le système hiéroglyphique','La différence entre signes phonétiques, idéogrammes et déterminatifs.','https://www.ucl.ac.uk/museums-static/digitalegypt/writing/system.html'],
    ['Université de Liège · Stéphane Polis','Les unilitères','Une présentation en français des signes qui notent une seule consonne (PDF).','https://lms.fun-mooc.fr/asset-v1%3Aulg%2B108024%2Bsession01%2Btype%40asset%2Bblock/6.2_Unilite_res.pdf'],
    ['Egyptian Hieroglyphs','Le répertoire de Gardiner','Comparer le dessin, le code et les différents emplois d’un signe.','https://www.egyptianhieroglyphs.net/gardiners-sign-list/'],
    ['Egyptian Hieroglyphs','Les noms en moyen égyptien','Approfondir le genre, le nombre et le génitif.','https://www.egyptianhieroglyphs.net/egyptian-hieroglyphs/lesson-2/'],
    ['Metropolitan Museum of Art','Le dessin du scribe','Observe la grille sous les signes de vie, de stabilité et de puissance.','https://www.metmuseum.org/art/collection/search/545148'],
    ['Metropolitan Museum of Art','Le scarabée de Thoutmosis III','Repère le nom Menkhéperrê sous le scarabée.','https://www.metmuseum.org/art/collection/search/557076'],
    ['Metropolitan Museum of Art','Le scarabée d’Hatchepsout','Distingue les titres royaux du cartouche de Maâtkarê.','https://www.metmuseum.org/art/collection/search/559844'],
    ['Metropolitan Museum of Art','La stèle de Mérenptah','Observe la table d’offrandes et les trois lignes qui invoquent Osiris, sous la scène.','https://www.metmuseum.org/art/collection/search/556552'],
    ['Metropolitan Museum of Art','Une stèle au nom effacé','L’ouverture de la formule est préservée, le nom du propriétaire est illisible.','https://www.metmuseum.org/art/collection/search/556778']
  ];
  main.innerHTML=`<div class="reading">
    <article class="paper prose"><h2>Conventions de lecture</h2>
    <p>Sesh propose une initiation au moyen égyptien. Les signes suivent la nomenclature de Gardiner. Les exemples sont normalisés et souvent remis en ligne, avec des espaces pour isoler les mots. Les scènes illustrées sont décoratives.</p>
    <p>Un même signe a parfois plusieurs fonctions. Les fiches donnent une valeur de travail pour les exercices. Nous utilisons j pour le roseau, ꜣ et ꜥ pour deux consonnes distinctes, un point pour certaines marques grammaticales et = devant les pronoms suffixes.</p>
    <p>Pour aller plus loin, consulte le <cite>Cours d’égyptien hiéroglyphique</cite> de Pierre Grandet et Bernard Mathieu ou <cite>Middle Egyptian</cite> de James P. Allen.</p></article>
    <h2 class="section-title">Textes et collections</h2>
    <div class="resources">${sources.map(([author,title,desc,url])=>`<a href="${url}" class="paper" target="_blank" rel="noopener noreferrer">
      <small>${author}</small><h3>${title}</h3><span>${desc}</span></a>`).join('')}</div>
    <p class="muted">Les notices et les cours sont en anglais, sauf indication contraire. Les liens s’ouvrent dans un nouvel onglet.</p>
    <details class="paper"><summary>Photographies de l’atelier</summary>
      <p>The Metropolitan Museum of Art, New York. Images du domaine public diffusées en Open Access. Les repères de l’atelier se superposent aux photographies originales.</p>
      <p>Rogers Fund, 1923 (23.3.4), 1909 (09.180.942) et 1927 (27.3.271). Don de Darius Ogden Mills, 1904 (04.2.533).</p></details>
    <details class="paper"><summary>Crédits des polices</summary>
      <p>Les polices sont intégrées à l’application sous licence SIL Open Font License 1.1.</p>
      <p><a class="source" href="./assets/fonts/DM-Sans-OFL.txt">DM Sans</a> · <a class="source" href="./assets/fonts/Lora-OFL.txt">Lora</a> · <a class="source" href="./assets/fonts/Noto-OFL.txt">Noto Sans et Noto Sans Egyptian Hieroglyphs</a></p></details>
    </div>`;
}
function settings() {
  main.innerHTML=`<div class="reading settings">
    <form class="paper" id="prefs"><h2>Mon profil</h2>
    <label>Prénom ou pseudonyme<input name="name" maxlength="30" value="${html(state.name)}" placeholder="Facultatif" autocomplete="off"></label>
    <label class="inline"><input name="large" type="checkbox" ${state.large?'checked':''}> Agrandir les hiéroglyphes</label>
    <button class="primary" type="submit">Enregistrer</button></form>
    <section class="paper">
    <h2>Ma sauvegarde</h2><p>Les résultats, les révisions et les favoris sont enregistrés dans ce navigateur. Pour changer d’appareil ou de navigateur, exporte le fichier puis importe-le sur le nouvel appareil.</p>
    <div class="actions">${btn('export','Exporter en JSON','secondary')+btn('import','Importer une sauvegarde','secondary')}</div>
    <input type="file" id="file" accept=".json,application/json" hidden>
    <p id="file-error" role="alert"></p></section>
    <section class="paper"><h2>Réinitialisation</h2><p>Efface le profil, les favoris et tous les résultats de cet appareil.</p>${btn('reset',i('trash',18)+'Réinitialiser mes données','danger')}</section>
  </div>`;
}
function go(hash) {
  if(location.hash==='#'+hash) route();
  else location.hash=hash;
}
function route() {
  if(modal.open) modal.close();
  document.body.classList.remove('opened');
  review=null; quiz=null;
  const [v,id,mode]=current();
  const l=v==='lecon'?lessons[Number(id)-1]:null;
  if(l) {
    state.level=l.level;
    if(mode==='exercices'&&!state.drafts[l.id]) state.drafts[l.id]={results:[],feedback:false};
    save();
  }
  layout(v,l?.title);
  if(l) {
    if(mode==='exercices') beginQuiz(l.questions,l.title,l);
    else lessonView(l);
  } else if(v==='atelier') workshop.enter(state,id);
  else if(v==='dictionnaire') dictionary();
  else if(v==='entrainement') {
    if(id&&/^(lecture|ecriture|[0-3])$/.test(id)) practice(id);
    else training();
  } else if(v==='revisions') {
    if(id&&/^(marked|due|new|all|[0-5])$/.test(id))newDeck(id);
    else reviews();
  } else if(v==='progression') progress();
  else if(v==='favoris') {
    if(!state.favLessons.length&&state.favSigns.length)favPage='signs';
    else if(!state.favSigns.length&&state.favLessons.length)favPage='lessons';
    favorites();
  }
  else if(v==='parametres') settings();
  else if(v==='ressources') sources();
  else home();
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function toggleFavorite(el) {
  const kind=el.dataset.kind;
  const id=kind==='sign'?el.dataset.id:Number(el.dataset.id);
  const a=kind==='sign'?state.favSigns:state.favLessons;
  const pos=a.indexOf(id);
  if(pos===-1) a.unshift(id); else a.splice(pos,1);
  save();
  for(const x of document.querySelectorAll(`[data-kind="${kind}"][data-id="${id}"]`)) x.outerHTML=star(kind,id);
  if(current()[0]==='favoris') favorites();
  if(current()[0]==='dictionnaire'&&libraryFilter==='marked') libraryResults();
  if(modal.open) modal.querySelector('.bookmark')?.focus({preventScroll:true});
  if(!modal.open) toast(pos===-1?'Ajouté aux favoris':'Retiré des favoris');
}
function download() {
  const link=document.createElement('a');
  const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
  link.href=url;link.download='sesh-'+localDay()+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
let pendingState=null;
modal.addEventListener('close',()=>{ pendingState=null; });
function confirmReplace(next,reset=false) {
  pendingState=next;
  popup(reset?'Effacer mes données ?':'Remplacer ma progression ?',
    `<p>${reset?'La progression et les favoris de ce navigateur seront perdus.':"L’import remplacera toutes les données Sesh de ce navigateur."} Cette opération est irréversible.</p>
    <div class="actions">${btn('close','Annuler','secondary')+btn('replace',reset?'Tout effacer':'Importer',reset?'danger':'primary')}</div>`);
}
document.addEventListener('change',async e=>{
  if(e.target.id==='family'){libraryFilter=e.target.value; libraryResults();}
  if(e.target.id==='file'&&e.target.files[0]){
    const file=e.target.files[0]; e.target.value='';
    const err=$('#file-error');err.textContent='';
    try {
      if(file.size>2e6) throw Error();
      const next=parseBackup(await file.text());
      if(err.isConnected)confirmReplace(next);
    } catch {err.textContent='Ce fichier n’est pas une sauvegarde Sesh valide. Tes données sont conservées.';}
  }
});
document.addEventListener('input',e=>{
  if(e.target.id==='search'){term=e.target.value; libraryResults();}
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.id==='prefs') {
    const data=new FormData(e.target);
    state.name=data.get('name').trim();state.large=data.has('large');
    save();layout('parametres');toast('Préférences appliquées');
  }
  if(e.target.id==='typing'&&$('#trans').value.trim()) evaluate($('#trans').value);
});
document.addEventListener('click',e=>{
  if(e.target.closest('.skip')){e.preventDefault();main.focus();return;}
  if(e.target.closest('#side a')&&document.body.classList.contains('opened'))toggleMenu(false);
  if(e.target===modal) {
    const b=modal.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) modal.close();
  }
  const el=e.target.closest('button[data-action]');
  if(!el||el.disabled)return;
  const {action,id}=el.dataset;
  if(action.startsWith('ac-')) return workshop.act(action,Number(id),el);
  switch(action) {
    case 'menu':toggleMenu(true);break;
    case 'menu-close':toggleMenu(false);break;
    case 'level':
      state.level=Number(id);save();home();
      $('.level.active').focus({preventScroll:true});
      $('.level.active').scrollIntoView({block:'nearest',inline:'nearest'});
      break;
    case 'star':toggleFavorite(el); break;
    case 'fav-page':favPage=id;favorites();break;
    case 'clear':term='';libraryFilter='all';dictionary();break;
    case 'close':modal.close();break;
    case 'sign':signPopup(byCode[id]);break;
    case 'mirror':{
      const flip=$('.inscription').classList.toggle('mirror');
      el.setAttribute('aria-pressed',String(flip));
      $('#caption').textContent=flip?'Le canard regarde vers la droite. Commence à droite, face à lui.':lessons[0].caption;
      break;
    }
    case 'train':go('entrainement/'+(id==='mix'?$('#quizLevel').value:id));break;
    case 'choose':evaluate(quiz.options[Number(id)]);break;
    case 'part':
      if(!quiz.selected.includes(Number(id)))quiz.selected.push(Number(id));
      renderQ();break;
    case 'unpart':quiz.selected.splice(Number(id),1);renderQ();break;
    case 'verify':evaluate(quiz.selected.map(j=>quiz.options[j]).join(' '));break;
    case 'key':{
      const t=$('#trans');
      t.setRangeText(id,t.selectionStart,t.selectionEnd,'end'); t.focus();break;
    }
    case 'continue':
      if(!quiz?.feedback)return;
      if(quiz.results.length===quiz.questions.length)finishQuiz();
      else {
        quiz.feedback=false;
        persistQuiz();prepareQ();
        if($('#trans'))$('#trans').focus({preventScroll:true});
        else main.focus({preventScroll:true});
      }
      window.scrollTo(0,0);
      break;
    case 'retry': route(); break;
    case 'deck':go('revisions/'+id);break;
    case 'flip':review.show=!review.show;showFlash();break;
    case 'rate':{
      if(!review?.show) return;
      const s=review.list[review.index];
      state.cards[s.id]=schedule(state.cards[s.id],id==='1');
      review.index++;
      review.known+=Number(id);
      review.show=false;
      recordDay(state);save();showFlash();break;
    }
    case 'reset':confirmReplace(initial(),true);break;
    case 'replace':
      if(!pendingState)break;
      state=pendingState;pendingState=null;
      blocked=false;$('#warning').textContent='';
      save();modal.close();route();toast('Données mises à jour');break;
    case 'export':download();break;
    case 'import':$('#file').click();break;
  }
});
document.addEventListener('keydown',e=>{
  if(!document.body.classList.contains('opened'))return;
  if(e.key==='Escape')toggleMenu(false);
  if(e.key==='Tab') {
    const focusables=$('#side').querySelectorAll('a,button');
    const first=focusables[0],last=focusables[focusables.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});
// Préserver le travail d’un autre onglet sans interrompre une réponse en cours.
window.addEventListener('storage',event=>{
  if(event.key!==storageKey || blocked) return;
  let latest;
  try { latest=parseBackup(localStorage.getItem(storageKey)); } catch { return; }
  const [view,id,mode]=current();
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const sameReading=same(latest.readings[id],state.readings[id]);
  const lesson=view==='lecon' && lessons[Number(id)-1];
  const lessonChanged=lesson && !same(latest.drafts[lesson.id],state.drafts[lesson.id]);
  if(view==='atelier' && sameReading && Object.hasOwn(state.readings,id)) latest.readings[id]=state.readings[id];
  Object.assign(state,latest);
  if(view==='atelier' && (!id || !sameReading)) workshop.enter(state,id);
  if(view==='progression') progress();
  if(view==='parcours' || !view) home();
  if(lessonChanged) {
    if(mode==='exercices' && state.drafts[lesson.id]) beginQuiz(lesson.questions,lesson.title,lesson);
    else lessonView(lesson);
  }
  if(!document.body.classList.contains('opened')) layout(view,lesson?.title);
});
window.addEventListener('hashchange',route);
route();

