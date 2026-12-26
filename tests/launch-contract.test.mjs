import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, chmodSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {compileModule} from 'svelte/compiler';

const hostSource=readFileSync(new URL('../src/wm/cog-host.svelte.ts',import.meta.url),'utf8');
const launch=readFileSync(new URL('../image/shell-extra/cgi-bin/launch',import.meta.url),'utf8');
const readiness=readFileSync(new URL('../image/config/includes.chroot/usr/local/bin/southbag-ready',import.meta.url),'utf8');

test('device window host POSTs to the hardened launch CGI',async()=>{
 const ts=new Bun.Transpiler({loader:'ts'}).transformSync(hostSource);
 const {js}=compileModule(ts,{filename:'host.svelte.js',generate:'server'});
 // Server output removes runes; the class needs no Svelte runtime helpers.
 const CogWindowHost=new Function(js.code.replace(/^import .*;$/mg,'').replace('export class','return class'))();
 const requests=[];
 const original=globalThis.fetch;
 globalThis.fetch=async(url,options)=>{requests.push({url,options});return {ok:true};};
 try{
  const host=new CogWindowHost();
  host.open('files',{title:'Files',size:{width:760,height:480},min:{width:420,height:280}});
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(requests.length,1);
  assert.equal(requests[0].url,'/cgi-bin/launch?app=files');
  assert.equal(requests[0].options.method,'POST');
  assert.match(launch,/REQUEST_METHOD:-.*POST/);
  assert.match(launch,/HTTP_ORIGIN:-.*http:\/\/127\.0\.0\.1:8080/);
  assert.equal(host.failed,null);
 }finally{globalThis.fetch=original;}
});

test('readiness ignores service cog windows but notices shell loss or replacement',()=>{
 const base=mkdtempSync(join(tmpdir(),'shell-pids-'));
 try{
  const proc=join(base,'proc');mkdirSync(proc);
  for(const [pid,id] of [[101,'shell'],[202,'files'],[303,'shell'],[404,'shell.fake']]){
   mkdirSync(join(proc,String(pid)));
   writeFileSync(join(proc,String(pid),'cmdline'),`/usr/bin/cog\0--gapplication-app-id=cc.southbag.${id}\0http://example.invalid/\0`);
  }
  const fn=readiness.slice(readiness.indexOf('shell_pids() {'),readiness.indexOf('\nshell_up()')).replaceAll('/proc/',proc+'/');
  function pids(list){
   const script=`busybox() { printf '%s\\n' '${list}'; }\n${fn}\nshell_pids\n`;
   const r=spawnSync('sh',['-c',script],{encoding:'utf8'});
   assert.equal(r.status,0,r.stderr);return r.stdout.trim();
  }
  assert.equal(pids('101'),'101');
  assert.equal(pids('202 101 404'),'101');
  assert.equal(pids('101 202'),'101');
  assert.equal(pids('202 404'),'');
  assert.notEqual(pids('303 202'),pids('101 202'));
 }finally{rmSync(base,{recursive:true,force:true});}
});

// Runs the real CGI against a recording manager and a stand-in browser.
function cgi(query,{browser=true}={}){
 const base=mkdtempSync(join(tmpdir(),'launch-cgi-'));
 try{
  const log=join(base,'log'),bin=join(base,'bin');mkdirSync(bin);
  const exe=(name,text)=>{writeFileSync(join(bin,name),text);chmodSync(join(bin,name),0o755);return join(bin,name);};
  const manager=exe('manager','#!/bin/sh\nprintf "%s\\n" "$@" > "$LAUNCH_LOG"\n');
  if(browser) exe('southbag-browser','#!/bin/sh\n');
  const script=launch.replace('manager=/usr/local/bin/southbag-device-session',`manager=${manager}`);
  assert.notEqual(script,launch);
  const r=spawnSync('sh',['-c',script],{encoding:'utf8',env:{PATH:`${bin}:/usr/bin:/bin`,HOME:base,LAUNCH_LOG:log,
   REQUEST_METHOD:'POST',HTTP_ORIGIN:'http://127.0.0.1:8080',QUERY_STRING:query}});
  assert.equal(r.status,0,r.stderr);
  let argv=null;try{argv=readFileSync(log,'utf8').trim().split('\n');}catch{}
  return {status:r.stdout.split('\r\n')[0],argv,base};
 }finally{rmSync(base,{recursive:true,force:true});}
}
const registry=readFileSync(new URL('../src/apps/registry.ts',import.meta.url),'utf8');
const ids=[...registry.matchAll(/^  \{ id: "([a-z-]+)"/gm)].map(m=>m[1]);

test('every app in the launcher is an instance of Southbag Browser',()=>{
 assert.equal(ids.length,12);
 const urls=new Set();
 for(const id of ids){
  const {status,argv,base}=cgi(`app=${id}`);
  assert.equal(status,'Status: 204',id);
  assert.deepEqual(argv.slice(0,4),['launch',id,'env','SOUTHBAG_OS=1'],id);
  assert.equal(argv[4],'southbag-browser',id);
  assert.equal(argv[5],`--user-data-dir=${base}/.local/share/southbag/device-session/browser`,id);
  if(id==='browser'){assert.equal(argv.length,6);continue;}
  assert.equal(argv.length,7,id);
  assert.match(argv[6],/^--app=(https:\/\/[a-z-]+\.southbag\.cc\/|http:\/\/127\.0\.0\.1:8080\/\?app=[a-z]+)$/,id);
  urls.add(argv[6]);
 }
 // The browser focuses an existing window for a URL it already has open, so
 // two apps sharing one would be one app.
 assert.equal(urls.size,11);
 assert.doesNotMatch(launch,/\bcog\b/);
});

test('launch refuses unknown apps, the assistant, and an image without the browser',()=>{
 for(const q of ['app=nonsense','app=assistant','app=files;id','']) {
  const r=cgi(q);assert.equal(r.status,'Status: 400',q);assert.equal(r.argv,null);
 }
 const r=cgi('app=files',{browser:false});
 assert.equal(r.status,'Status: 503');assert.equal(r.argv,null);
});

test('the session manager admits exactly the launcher set',()=>{
 const m=readFileSync(new URL('../image/config/includes.chroot/usr/local/bin/southbag-device-session',import.meta.url),'utf8');
 const list=m.match(/case "\$name" in ([a-z|]+)\) ;; \*\) exit 1/)[1].split('|');
 assert.deepEqual(list.sort(),[...ids].sort());
});
