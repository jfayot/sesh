import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { readings } from '../dist/readings.js';
import { lessons } from '../dist/course.js';
import { byGlyph } from '../dist/signs.js';
import { initial, xp, localDay, parseBackup, newReading, answerReading, readingOver,
  readingCorrect, readingScore } from '../dist/engine.js';

const correct=q=>q.type==='order'?q.options.map((_,j)=>j):q.correct;
const wrong=q=>q.type==='order'?correct(q).reverse():(q.correct+1)%q.options.length;
const restore=s=>parseBackup(JSON.stringify(s));

test('quatre photos locales, vingt étapes, repères et fiches valides',async()=>{
  assert.equal(new Set(readings.map(x=>x.id)).size,4);
  assert.deepEqual(readings.map(x=>x.level),[0,1,2,3]);
  for(const item of readings) {
    const bytes=await readFile(new URL('../dist/assets/met/'+item.image,import.meta.url));
    assert.ok(bytes.length>10000);
    assert.ok(item.image.startsWith(String(item.met)));
    assert.ok(lessons[item.lesson-1] && item.alt && item.reading && item.translation && item.note);
    assert.equal(item.steps.length,5);
    assert.equal(item.steps[0].type,'locate');
    assert.equal(item.steps.at(-1).type,'order');
    for(const q of item.steps) {
      assert.ok(q.prompt && q.glyph && q.hint && q.explanation);
      assert.equal(new Set(q.options).size,q.options.length);
      assert.ok(q.options.length>=3);
      if(q.type==='locate') {
        assert.equal(q.options.length,q.targets.length);
        assert.deepEqual(q.boxes,[q.targets[q.correct]]);
      }
      if(q.type!=='order') assert.ok(q.options[q.correct]);
      for(const [x,y,w,h] of q.targets||q.boxes) {
        assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=100 && y+h<=100);
      }
      for(const g of q.glyph.match(/[\u{13000}-\u{1342f}]/gu)) assert.ok(byGlyph[g],g);
      assert.equal(readingCorrect(q,correct(q)),true);
      assert.equal(readingCorrect(q,wrong(q)),false);
    }
  }
});

test('la sauvegarde 1.0 conserve le profil, les réponses, les cartes et les favoris',()=>{
  const legacy=initial();
  delete legacy.readings;
  legacy.name='Maât';
  legacy.level=3;
  legacy.favLessons=[4,18];
  legacy.favSigns=['N5','R11'];
  legacy.cards.R11={box:3,due:localDay()};
  legacy.drafts[12]={results:[true,false],feedback:true};
  legacy.scores[4]=3;
  legacy.practice={count:11,correct:8};
  const restored=restore(legacy);
  assert.deepEqual(restored,{...legacy,readings:{}});
  assert.equal(xp(restored),37);
});

test('sauvegarde à chaque correction et reprise après la dernière étape',()=>{
  let state=initial();
  for(const [j,item] of readings.entries()) {
    for(const [k,q] of item.steps.entries()) {
      const pick=k===2?wrong(q):correct(q);
      assert.ok(answerReading(state,item,pick));
      assert.ok(!answerReading(state,item,pick)); // Double clic
      state=restore(state);
      const r=state.readings[item.id];
      assert.deepEqual(r.picks[k],pick);
      assert.equal(r.picks.length,k+1);
      assert.equal(r.feedback,true);
      assert.equal(readingOver(item,r),false);
      r.feedback=false;
      state=restore(state);
    }
    const r=state.readings[item.id];
    assert.equal(readingOver(item,r),true);
    assert.equal(readingScore(item,r),4);
    assert.equal(r.best,4);
    assert.equal(xp(state),20*(j+1));
    assert.equal(answerReading(state,item,2),false);
  }
  assert.ok(state.days.includes(localDay()));
});

test('les tentatives ne cumulent pas les points et le meilleur score reste acquis',()=>{
  const state=initial(), item=readings[0];
  for(const [right,best] of [[0,0],[4,4],[1,4],[5,5],[5,5]]) {
    const r=state.readings[item.id]=newReading(state.readings[item.id]?.best);
    item.steps.forEach((q,j)=>{
      assert.ok(answerReading(state,item,j<right?correct(q):wrong(q)));
      r.feedback=false;
    });
    assert.equal(r.best,best);
    assert.equal(xp(restore(state)),5*best);
  }
});

test('rejet des identifiants, indices et assemblages invalides',()=>{
  const item=readings[0], state=initial();
  const data={...newReading(),best:5,picks:item.steps.map(correct)};
  for(const bad of [{picks:[-1]},{picks:[3]},{picks:['0']},{picks:[],feedback:true},{best:6},
    {best:0},{picks:[...data.picks.slice(0,4),[0,0,1]]},{picks:[...data.picks.slice(0,4),[0,1]]}]) {
    state.readings={[item.id]:{...data,...bad}};
    assert.throws(()=>restore(state));
  }
  state.readings={constructor:data};
  assert.throws(()=>restore(state));
});
