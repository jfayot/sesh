import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { lessons, levels } from '../dist/course.js';
import { signs, families, byGlyph, byCode } from '../dist/signs.js';
import { initial, xp, localDay, streak, schedule, dueSigns, courseAt, endLesson, completed, deck,
  nextLesson, filterSigns, signQuiz, matches, scrambled, parseBackup } from '../dist/engine.js';

test('4 niveaux de 6 leçons, 96 exercices corrigés et toutes les séquences jouables',()=>{
  assert.equal(levels.length,4);
  assert.equal(lessons.length,24);
  for(const [j,lvl] of levels.entries()) {
    assert.ok(lvl.title);
    const list=courseAt(j);
    assert.equal(list.length,6);
    for(const [n,l] of list.entries()) {
      assert.equal(l.id,j*6+n);
      assert.equal(l.questions.length,4);
      assert.ok(l.method && l.intro && l.example && l.caption && l.sample);
      for(const q of l.questions) {
        assert.ok(q.explanation && q.prompt);
        if(q.type==='order'){
          assert.equal(q.answer,q.parts.join(' '));
          assert.notDeepEqual(scrambled(q.parts),q.parts);
          assert.deepEqual(scrambled(q.parts).sort(),[...q.parts].sort());
        } else {
          assert.equal(q.type,'choice');
          assert.equal(new Set(q.options).size,3);
          assert.equal(q.options.filter(x=>matches(q,x)).length,1);
        }
      }
    }
  }
});
test('les signes de chaque leçon et corrigé possèdent une fiche',()=>{
  assert.equal(signs.length,75);
  assert.equal(Object.keys(byGlyph).length,75);
  assert.equal(Object.keys(byCode).length,75);
  for(const glyph of JSON.stringify(lessons).match(/[\u{13000}-\u{1342f}]/gu)) assert.ok(byGlyph[glyph],glyph);
  for(const s of signs) {
    assert.equal([...s.glyph].length,1);
    assert.ok(s.value&&s.name&&s.note&&families[s.family]);
    assert.equal(byGlyph[s.glyph],byCode[s.id]);
  }
});
test('recherche par nom, graphie, translittération exacte et référence',()=>{
  for(const q of ['chouette','g17','𓅓','m']) assert.equal(filterSigns(signs,q)[0].id,'G17');
  assert.equal(filterSigns(signs,'ḫ')[0].id,'Aa1');
  assert.equal(filterSigns(signs,'h')[0].id,'O4');
  assert.equal(filterSigns(signs,'etoile')[0].id,'N14');
});
test('les choix créés dynamiquement ont toujours une réponse unique',()=>{
  for(let run=0;run<30;run++){
    const set=signQuiz(signs.filter(s=>s.family<3));
    assert.equal(set.length,10);
    assert.equal(new Set(set.map(q=>q.sign)).size,10);
    for(const q of set) {
      assert.equal(new Set(q.options).size,3);
      assert.equal(q.options.filter(x=>matches(q,x)).length,1);
    }
  }
});
test('saisie Unicode, normalisation et distinction entre consonnes',()=>{
  const question={type:'write',answer:'ḥtp'};
  assert.equal(matches(question,' ḤTP '.normalize('NFD')),true);
  assert.equal(matches(question,'htp'),false);
});
test('seuil de réussite, reprise des brouillons et meilleur score',()=>{
  const s=initial();
  assert.equal(nextLesson(s).id,0);
  assert.equal(endLesson(s,0,2),10);
  assert.equal(completed(s,lessons[0]),false);
  assert.equal(endLesson(s,0,3),5);
  assert.equal(completed(s,lessons[0]),true);
  assert.equal(endLesson(s,0,1),0);
  assert.equal(xp(s),15);
  assert.equal(nextLesson(s).id,1);
  s.drafts[3]={results:[true],feedback:false};
  assert.equal(nextLesson(s).id,3);
  endLesson(s,3,4);
  assert.equal(nextLesson(s).id,1);
  for(const l of lessons) endLesson(s,l.id,4);
  assert.equal(xp(s),480);
  assert.equal(s.days.length,1);
  assert.equal(nextLesson(s),undefined);
});
test('révisions par jours locaux, répétition et intervalles bornés',()=>{
  const day=new Date(2026,11,31,23,30);
  const s=initial();
  const g=signs[0].id;
  s.cards[g]=schedule(undefined,true,day);
  assert.deepEqual(s.cards[g],{box:1,due:'2027-01-01'});
  assert.equal(dueSigns(s,localDay(day)).length,0);
  assert.equal(dueSigns(s,'2027-01-01').length,1);
  assert.equal(deck(s,'new').length,74);
  const learned=schedule(s.cards[g],true,day);
  assert.deepEqual(learned,{box:2,due:'2027-01-03'});
  assert.deepEqual(schedule(learned,false,day),{box:0,due:'2026-12-31'});
  assert.deepEqual(schedule({box:5},true,day),{box:5,due:'2027-01-30'});
});
test('séries de jours, passage au jour suivant et interruption',()=>{
  const days=['2026-03-28','2026-03-29','2026-03-30'];
  assert.equal(streak(days,new Date(2026,2,30)),3);
  assert.equal(streak(days,new Date(2026,2,31)),3);
  assert.equal(streak(days,new Date(2026,3,1)),0);
});
test('sauvegarde, import et rejet de données incohérentes',()=>{
  const s=initial();
  s.favSigns=['N5','G39'];s.favLessons=[0,12];s.scores[9]=3;
  s.cards.G39=schedule(null,true);
  s.drafts[0]={results:[false,true],feedback:true};
  assert.deepEqual(parseBackup(JSON.stringify(s)),s);
  for(const invalid of [{level:4},{version:2},{scores:{0:7}},{favSigns:['constructor']},
      {cards:{BAD:{box:0,due:'2026-02-01'}}},{favLessons:[null]},{drafts:{0:{results:[true,true,true,true],feedback:false}}}]){
    assert.throws(()=>parseBackup(JSON.stringify({...s,...invalid})));
  }
});
test('les fichiers nécessaires au rendu sont intégrés au projet',async()=>{
  for(const path of ['dist/index.html','dist/style.css','dist/app.js']){
    const source=await readFile(path,'utf8');
    for(const [,asset] of source.matchAll(/['"]\.\/(assets\/[^"']+)['"]/g))await access('dist/'+asset);
  }
  assert.equal((await readFile('dist/assets/fonts/NotoSansEgyptianHieroglyphs-Regular.woff')).subarray(0,4).toString(),'wOFF');
});
