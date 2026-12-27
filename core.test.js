const {test}=require('node:test');const assert=require('node:assert/strict');const C=require('./core.js');
const a=C.validate({title:'Proteção de dados',court:'tjsp',date:'2024-01-02',tags:'LGPD, Privacidade, lgpd',holding:'Decisão sobre informações'});
const b=C.validate({title:'Prova documental',court:'STJ',date:'2023-12-01',tags:'Processo civil'});
test('validates and normalizes',()=>{assert.equal(a.court,'TJSP');assert.deepEqual(a.tags,['LGPD','Privacidade']);assert.throws(()=>C.validate({title:' ',court:'STJ'}));assert.throws(()=>C.validate({title:'x',court:'STJ',date:'2024-02-30'}));});
test('searches accents, tags, and multiple words',()=>{assert.deepEqual(C.search([a,b],{query:'PROTECAO informacoes'}),[a]);assert.deepEqual(C.search([a,b],{theme:'LGPD'}),[a]);assert.deepEqual(C.search([a,b],{court:'STJ'}),[b]);});
test('orders dates and missing dates last',()=>{let c=C.validate({title:'Outro',court:'STF'});assert.deepEqual(C.search([b,c,a]),[a,b,c]);assert.deepEqual(C.search([a,c,b],{sort:'old'}),[b,a,c]);});
test('rejects unsafe links',()=>{assert.equal(C.safeURL('javascript:alert(1)'),'');assert.equal(C.safeURL('https://example.org'),'https://example.org/');assert.throws(()=>C.validate({title:'x',court:'X',url:'file:///etc/passwd'}));});
test('backup validation',()=>{assert.deepEqual(C.parseBackup(JSON.stringify({version:1,decisions:[a,b]})),[a,b]);assert.throws(()=>C.parseBackup('{"version":2,"decisions":[]}'));assert.throws(()=>C.parseBackup('{"version":1,"decisions":[{}]}'));});
test('CSV escapes quotes and formula prefixes',()=>{const r=C.validate({title:'=1+1',court:'STJ',summary:'aspas "a"; linha\nseguinte'});const s=C.csv([r]);assert.ok(s.startsWith('\uFEFF'));assert.ok(s.includes('"\'=1+1"'));assert.ok(s.includes('aspas ""a""; linha\nseguinte'));});

test('comparison requires two different existing records',()=>{const rows=[{...a,id:'a'},{...b,id:'b'}];assert.deepEqual(C.comparison(rows,['b','a']),[rows[1],rows[0]]);assert.throws(()=>C.comparison(rows,['a','a']));assert.throws(()=>C.comparison(rows,['a','x']));});
test('comparison selection toggles and limits to two',()=>{assert.deepEqual(C.toggleSelection(['a'],'b'),['a','b']);assert.deepEqual(C.toggleSelection(['a','b'],'a'),['b']);assert.throws(()=>C.toggleSelection(['a','b'],'c'));});
test('rejects malformed imports',()=>{assert.throws(()=>C.parseBackup(JSON.stringify({version:1,decisions:[{title:'x',court:'X',tags:[42]}]})));assert.throws(()=>C.validate({title:'x',court:'X',url:'https://a:b@host.test'}));});
