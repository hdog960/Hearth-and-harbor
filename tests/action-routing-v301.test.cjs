/* Hearth & Harbor v3.0.1 — every in-game button must reach a handler.
 * All [data-act] buttons are dispatched by game.js handleAction(). A module can
 * render a button and handle it internally, yet the tap does nothing if game.js
 * never forwards the action. This happened to six Pip modules (v2.7.3–v2.7.9). */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),
 fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const game=read('game.js');

function handleActionBody(){
 const start=game.indexOf('function handleAction(action,id){');
 assert.ok(start>0,'game.js handleAction exists');
 const end=game.indexOf('\n}',start);
 return game.slice(start,end);
}
const body=handleActionBody();

/* Literal data-act values rendered by a file ("${...}" templates are skipped). */
function actionsIn(file){
 const src=read(file),out=new Set();
 for(const m of src.matchAll(/data-act=\\?["'`]([a-z0-9][a-z0-9-]*)/g))out.add(m[1]);
 return [...out];
}
function routed(action){
 const prefix=(action.match(/^([a-z0-9]+-)/)||[])[1];
 if(body.includes(`'${action}'`))return true;
 if(prefix&&body.includes(`startsWith('${prefix}')`))return true;
 for(const m of body.matchAll(/\/\^\(([a-z0-9|]+)\)-\//g))
  if(prefix&&m[1].split('|').includes(prefix.slice(0,-1)))return true;
 return false;
}

const modules=fs.readdirSync(root).filter(f=>f.endsWith('.js')&&f!=='game.js'&&f!=='sw.js');

test('every module button prefix is forwarded by game.js handleAction',()=>{
 const missing=[];
 for(const f of modules)for(const a of actionsIn(f))if(/^[a-z0-9]+-/.test(a)&&!routed(a))missing.push(`${f}: ${a}`);
 assert.deepEqual(missing,[],'buttons that would silently do nothing when tapped');
});

test('the six formerly unrouted Pip groups reach littleSprouts.handle',()=>{
 for(const p of ['pr273','pn275','ph276','pd277','pi278','pm279'])
  assert.ok(routed(`${p}-start`),`${p}- actions are forwarded`);
 assert.match(body,/\/\^\(pr273\|pn275\|ph276\|pd277\|pi278\|pm279\)-\/\.test\(action\)\)return littleSprouts\.handle\(action,id\)/);
});

test('little-sprouts still dispatches each forwarded group to its module',()=>{
 const ls=read('little-sprouts-v272.js');
 for(const [p,mod] of [['pr273','routines'],['pn275','neighbors'],['ph276','homeHelp'],['pd277','dreams'],['pi278','projects'],['pm279','guides']])
  assert.ok(ls.includes(`if(action.startsWith('${p}-'))return ${mod}.handle(action,id);`),`${p} → ${mod}`);
});

test('direct talk shortcuts keep priority over the generic Pip forward',()=>{
 const direct=body.indexOf("action==='pm279-direct'"),generic=body.indexOf('(pr273|pn275|ph276|pd277|pi278|pm279)');
 assert.ok(direct>0&&generic>direct,'pm279-direct is handled before the generic forward');
 assert.ok(body.indexOf("action==='pn275-direct'")<generic,'pn275-direct is handled before the generic forward');
});
