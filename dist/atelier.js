import { readings } from './readings.js';
import { levels, lessons } from './course.js';
import { icon as i, rank } from './icons.js';
import { answerReading, newReading, readingCorrect, readingScore, readingOver,
  shuffle, scrambled } from './engine.js';

const path=item=>'atelier/'+item.id;
const source=item=>'https://www.metmuseum.org/art/collection/search/'+item.met;
const image=item=>'./assets/met/'+item.image;
const letters='ABC';

function status(item,r) {
  if(readingOver(item,r)) return 'Record '+r.best+'/'+item.steps.length;
  if(r) return 'Étape '+(r.picks.length+1-Number(r.feedback))+'/'+item.steps.length;
  return item.steps.length+' étapes';
}

export function workshopProgress(s,line) {
  const count=readings.filter(x=>s.readings[x.id]?.best!=null).length;
  return `<details class="paper breakdown">
    <summary>${i('museum')} Atelier de lecture ${line(count,readings.length)}<span>${count}/${readings.length}</span>${i('down',18)}</summary>
    ${readings.map(item=>`<a href="#${path(item)}" class="result-line">
      <span>${item.title}</span><b>${status(item,s.readings[item.id])}</b></a>`).join('')}</details>`;
}
export function workshopLink(s,level) {
  const item=readings.find(r=>r.level===level);
  const r=s.readings[item.id];
  return `<a class="paper gallery-link" href="#${path(item)}">
    <img alt="" loading="lazy" src="${image(item)}"><span>
    <small>Atelier de lecture · ${status(item,r)}</small><strong>${item.title}</strong></span>${i('museum')}</a>`;
}

function catalogue(state) {
  return `<p class="sub">Déchiffre quatre objets du Metropolitan Museum of Art. Commence par celui qui t’intrigue.</p>
    <div class="exhibits">${readings.map(item=>{
      const r=state.readings[item.id], done=readingOver(item,r);
      return `<a class="paper exhibit" href="#${path(item)}">
        <div class="exhibit-cover"><img src="${image(item)}" alt=""></div>
        <div class="exhibit-copy">
          <div class="eyebrow">${rank(item.level)} ${levels[item.level].name}</div>
          <h2>${item.title}</h2><p>${item.lead}</p>
          <div class="exhibit-state">${done?i('check',16):''}${status(item,r)}
            <strong>${done?'Relire':r?'Reprendre':'Explorer'}</strong></div>
        </div></a>`;
    }).join('')}</div>
    <div class="museum-note">${i('info',18)}<p>Les photos montrent les objets originaux. Les signes en regard sont normalisés et parfois réordonnés pour la lecture. Chaque fiche donne accès à la notice du musée.</p></div>`;
}

function box([x,y,w,h]) {
  return `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
}
function artifact(item,step,feedback) {
  const find=step?.type==='locate' && !feedback;
  return `<div class="artifact" style="--ratio:${item.width/1000}">
    <img alt="${item.alt}" src="${image(item)}" width="${item.width}" height="1000">
    ${find?step.targets.map((b,j)=>`<button class="hotspot" type="button" data-action="ac-answer" data-id="${j}"
      aria-label="Zone ${letters[j]} · ${step.options[j]}" style="${box(b)}"><span>${letters[j]}</span></button>`).join(''):
      (step?.boxes||[]).map(b=>`<span class="highlight" aria-hidden="true" style="${box(b)}"></span>`).join('')}
    </div>`;
}
function figure(item,step,feedback) {
  return `<figure class="paper specimen">
    <div class="photo-ground" data-item="${item.id}">
      ${artifact(item,step,feedback)}
      <button class="magnify" type="button" data-action="ac-zoom" aria-label="Agrandir la photo" title="Agrandir la photo">${i('expand',18)}</button>
    </div>
    <figcaption><strong>${item.object}</strong><span>${item.date}</span>
      <a href="${source(item)}" target="_blank" rel="noopener noreferrer" class="source">The Met · ${item.inventory}</a>
    </figcaption></figure>`;
}

export function createWorkshop({main,modal,popup,inscription,breadcrumbs,btn,link,line,save,layout}) {
  let state,item,r,options,selected,hintOpen;
  const stepIndex=()=>r.picks.length-Number(r.feedback);
  const step=()=>item.steps[stepIndex()];
  const refresh=()=>{
    save();
    layout('atelier',item.title);
  };
  function enter(s,id) {
    state=s;
    item=readings.find(x=>x.id===id);
    if(!item) {
      main.innerHTML=catalogue(state);
      return;
    }
    r=state.readings[item.id]??newReading();
    startStep();
  }
  function startStep() {
    hintOpen=false;
    selected=[];
    const q=step();
    if(q) {
      const keys=q.options.map((_,j)=>j);
      options=q.type==='order'?scrambled(keys):q.type==='locate'?keys:shuffle(keys);
    }
    render();
  }
  function choose(q) {
    const pick=r.picks[stepIndex()];
    return `<div class="options">${options.map(n=>{
      const style=r.feedback?(n===q.correct?' right':n===pick?' wrong':''):'';
      const letter=q.type==='locate'?`<span class="zone-letter">${letters[n]}</span>`:'';
      return btn('ac-answer',letter+q.options[n]+(style?i(n===q.correct?'check':'x',18):''),
        'option'+style,`data-id="${n}" ${r.feedback?'disabled':''}`);
    }).join('')}</div>`;
  }
  function order(q) {
    if(r.feedback) return `<p class="selection"><b>Ta proposition</b> · ${r.picks[stepIndex()].map(n=>q.options[n]).join(' · ')}</p>`;
    return `<p class="smalltip">Choisis les éléments dans l’ordre. Touche un élément placé pour le retirer.</p>
      <div class="arranged" aria-label="Ta proposition">
        ${selected.map((n,j)=>btn('ac-remove',q.options[n],'chip',`data-id="${j}" aria-label="Retirer ${q.options[n]}"`)).join('')}
        ${'<span class="slot"></span>'.repeat(options.length-selected.length)}
      </div>
      <div class="pieces">${options.map(n=>btn('ac-add',q.options[n],'chip',`data-id="${n}" ${selected.includes(n)?'disabled':''}`)).join('')}</div>
      ${btn('ac-submit','Vérifier','primary',selected.length===options.length?'':'disabled')}`;
  }
  function feedback(q,index) {
    const correct=readingCorrect(q,r.picks[index]);
    return `<div class="correction ${correct?'positive':'negative'}" role="status">
      <b>${i(correct?'check':'info')} ${correct?'Bonne réponse !':'À retenir'}</b>
      ${!correct?`<div>Réponse attendue · <strong>${q.type==='order'?q.options.join(' · '):q.options[q.correct]}</strong></div>`:''}
      <p>${q.explanation}</p></div>
      ${btn('ac-next',(index===item.steps.length-1?'Voir le bilan':'Étape suivante'))}`;
  }
  function exercise(q) {
    const index=stepIndex();
    return `<article class="paper atelier-step">
      <div class="exercise-head"><span class="eyebrow">Étape ${index+1} sur ${item.steps.length}</span>${line(r.picks.length,item.steps.length)}</div>
      <h2>${q.prompt}</h2>
      <div class="sample tone2">${inscription(q.glyph,r.feedback)}</div>
      ${!r.feedback?`<details class="clue" ${hintOpen?'open':''}><summary>${i('info',16)} Un indice ${i('down',15)}</summary><p>${q.hint}</p></details>`:
        '<small class="inspect-tip">Sélectionne un signe pour ouvrir sa fiche.</small>'}
      ${q.type==='order'?order(q):choose(q)}
      ${r.feedback?feedback(q,index):''}
    </article>`;
  }
  function result() {
    const next=readings[readings.indexOf(item)+1];
    return `<article class="paper translation">
      <div class="eyebrow">Lecture terminée · ${readingScore(item,r)}/${item.steps.length} · Record ${r.best}/${item.steps.length}</div>
      <h2>${item.title}</h2>
      <div class="interpretation"><div>${inscription(item.steps.at(-1).glyph,true)}</div>
        <strong>${item.reading}</strong><p>${item.translation}</p></div>
      <p>${item.note}</p>
      <div class="actions">
        ${next?link(path(next),'Lecture suivante'):link('progression','Voir ma progression')}
        ${btn('ac-retry',i('rotate',17)+'Recommencer','secondary')}
      </div>
      <h3>Revoir les étapes</h3>
      ${item.steps.map((q,j)=>{
        const correct=readingCorrect(q,r.picks[j]);
        return `<details class="review-step">
          <summary><span class="${correct?'clear':'mistake'}" aria-label="${correct?'Juste':'À revoir'}">${i(correct?'check':'x',18)}</span>${q.prompt}</summary>
          <div class="sample tone2">${inscription(q.glyph,true)}</div>
          <b>${q.type==='order'?q.options.join(' · '):q.options[q.correct]}</b>
          <p>${q.explanation}</p>${btn('ac-detail',i('search',17)+'Revoir sur la photo','soft',`data-id="${j}"`)}</details>`;
      }).join('')}</article>`;
  }
  function render() {
    const q=step();
    main.innerHTML=`${breadcrumbs('atelier','Toutes les lectures',item.title)}
      <section class="workshop">
        <div class="reference">${figure(item,q,r.feedback)}
          ${link('lecon/'+item.lesson,i('book',17)+'Leçon '+item.lesson+' · '+lessons[item.lesson-1].title,'text-btn related')}</div>
        ${q?exercise(q):result()}
      </section>`;
  }
  function zoom(q,answered) {
    popup(item.object,`<div class="photo-window">${artifact(item,q,answered)}</div>
      <div class="actions">${btn('ac-scale',i('search',17)+'Agrandir le détail','soft','aria-pressed="false"')}
      ${btn('close','Fermer','secondary')}</div>`,'photo-dialog');
    const areas=q?.type==='locate' && !answered?q.targets:q?.boxes;
    const frame=modal.querySelector('.photo-window');
    const bounds=areas||[[0,0,100,100]];
    for(let i=0;i<2;i++) {
      const min=Math.min(...bounds.map(b=>b[i])), max=Math.max(...bounds.map(b=>b[i]+b[i+2]));
      frame.dataset[i?'cy':'cx']=(min+max)/200;
    }
  }
  function scale(button) {
    const frame=modal.querySelector('.photo-window');
    const enlarged=frame.classList.toggle('magnified');
    button.setAttribute('aria-pressed',String(enlarged));
    button.innerHTML=i('search',17)+(enlarged?'Vue entière':'Agrandir le détail');
    frame.scrollLeft=frame.scrollWidth*Number(frame.dataset.cx)-frame.clientWidth/2;
    frame.scrollTop=frame.scrollHeight*Number(frame.dataset.cy)-frame.clientHeight/2;
  }
  function arrange() {
    hintOpen=main.querySelector('.clue')?.open;
    const host=main.querySelector('.atelier-step');
    host.outerHTML=exercise(step());
    const focus=main.querySelector('.pieces .chip:enabled')||main.querySelector('[data-action="ac-submit"]');
    focus?.focus({preventScroll:true});
  }
  function act(action,id,el) {
    if(!item) return;
    if(action==='ac-zoom') return zoom(step(),r.feedback);
    if(action==='ac-scale') return scale(el);
    if(action==='ac-detail') return zoom(item.steps[id],true);
    if(action==='ac-retry' && readingOver(item,r)) {
      state.readings[item.id]=r=newReading(r.best);
    } else if(action==='ac-next' && r.feedback) {
      r.feedback=false;
    } else if((action==='ac-answer'||action==='ac-submit') && !r.feedback) {
      if(!answerReading(state,item,action==='ac-submit'?selected:id)) return;
      r=state.readings[item.id];
      if(modal.open) modal.close();
      refresh();
      render();
      main.querySelector('[data-action="ac-next"]').focus({preventScroll:true});
      main.querySelector('[data-action="ac-next"]').scrollIntoView({block:'nearest'});
      return;
    } else if((action==='ac-add'||action==='ac-remove') && !r.feedback) {
      if(action==='ac-remove') selected.splice(id,1);
      else if(!selected.includes(id)) selected.push(id);
      return arrange();
    } else return;
    refresh();
    startStep();
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  return {enter,act};
}
