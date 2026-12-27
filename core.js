/* JurisAcervo: small portable model, no dependencies. */
(function(root){
'use strict';
const limits={title:180,court:60,body:100,process:80,date:10,summary:12000,holding:8000,notes:8000,url:2000};
const normalize = value => String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim();
function safeURL(value){if(!value)return '';try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password?u.href:'';}catch{return '';}}
function dateValid(d){return /^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(Date.parse(d))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;}
function validate(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Registro inválido.');
 const obj={};
 for(const [k,max] of Object.entries(limits)){if(input[k]!=null&&typeof input[k]!=='string')throw Error('Campo inválido: '+k);obj[k]=(input[k]||'').trim();if(obj[k].length>max)throw Error('Campo muito longo: '+k);}
 if(!obj.title||!obj.court)throw Error('Título e tribunal são obrigatórios.');
 if(obj.date&&!dateValid(obj.date))throw Error('Data de julgamento inválida.');
 if(obj.url&&!safeURL(obj.url))throw Error('Informe um link http ou https válido.');
 const raw=Array.isArray(input.tags)?input.tags:typeof input.tags==='string'?input.tags.split(','):[];if(raw.some(t=>typeof t!=='string'))throw Error('Temas inválidos.');
 const tags=[];for(const t of raw){let s=t.trim();if(s.length>80)throw Error('Tema muito longo.');if(s&&!tags.some(x=>normalize(x)===normalize(s)))tags.push(s);}
 if(tags.length>30)throw Error('Limite de 30 temas por decisão.');
 obj.tags=tags;obj.court=obj.court.toLocaleUpperCase('pt-BR');obj.url=safeURL(obj.url);return obj;
}
function search(rows,{query='',court='',theme='',sort='recent'}={}){
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 return rows.filter(r=>(!court||r.court===court)&&(!theme||r.tags.includes(theme))&&terms.every(t=>normalize([r.title,r.court,r.body,r.process,r.summary,r.holding,r.notes,...r.tags].join(' ')).includes(t))).sort((a,b)=>{
 if(sort==='title')return a.title.localeCompare(b.title,'pt-BR');
 if(!a.date||!b.date)return (b.date?1:0)-(a.date?1:0);
 return sort==='old'?a.date.localeCompare(b.date):b.date.localeCompare(a.date);
 });
}
function csvCell(value){let s=String(value??'');if(/^[\s]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csv(rows){const keys=['title','court','body','process','date','tags','summary','holding','notes','url'];const names=['Título','Tribunal','Órgão julgador','Processo','Data','Temas','Ementa / resumo','Tese','Anotações','Fonte'];return '\uFEFF'+[names.map(csvCell).join(';'),...rows.map(r=>keys.map(k=>csvCell(k==='tags'?r.tags.join(', '):r[k])).join(';'))].join('\r\n');}
function parseBackup(source){const data=JSON.parse(source);if(!data||data.version!==1||!Array.isArray(data.decisions))throw Error('Formato incompatível. Use um backup JSON do JurisAcervo.');if(data.decisions.length>3000)throw Error('Limite de 3.000 decisões por importação.');return data.decisions.map(validate);}
function toggleSelection(selected,id){if(selected.includes(id))return selected.filter(x=>x!==id);if(selected.length>=2)throw Error('Selecione no máximo duas decisões.');return [...selected,id];}
function comparison(rows,ids){if(ids.length!==2||ids[0]===ids[1])throw Error('Selecione duas decisões distintas.');const chosen=ids.map(id=>rows.find(r=>r.id===id));if(chosen.some(r=>!r))throw Error('Uma das decisões não está mais disponível.');return chosen;}
const api={normalize,safeURL,validate,search,csv,parseBackup,toggleSelection,comparison};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.JurisCore=api;
})(typeof window==='undefined'?globalThis:window);
