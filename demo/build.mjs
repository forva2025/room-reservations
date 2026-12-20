import {pathToFileURL as moduleUrl} from 'node:url'
import {createServer} from 'node:http'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'
import {createRequire} from 'node:module'
import {mkdirSync,writeFileSync,readdirSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const here=dirname(fileURLToPath(import.meta.url))
const src=p=>readFileSync(p,'utf8').replaceAll('\r\n','\n')
const hash=b=>createHash('sha256').update(b).digest('hex')
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
async function build(slug){
 const repo=dirname(here),get=p=>src(join(repo,p))
 const app=(await import(moduleUrl(join(repo,'app/app.js')))).default
 const {steps}=await import(moduleUrl(join(repo,'app/journey.js')))
 const forms=[...app.forms,...app.tools]
 const es=createRequire(join(repo,'package.json'))('esbuild')
 const dist=join(repo,'dist','pages')
 mkdirSync(dist,{recursive:true})
 const files={}
 const put=(name,body)=>{
  const bytes=Buffer.from(body)
  files[name]={bytes:bytes.length,gzip:gzipSync(bytes).length,sha256:hash(bytes)}
  writeFileSync(join(dist,name),bytes)
 }
 // Reuse only the pure domain helpers. Exclude the connection and migration code.
 const db=get('core/db.js'),access=get('core/access.js')
 const helpers=db.slice(db.indexOf('export function check'),db.indexOf('export async function database'))
 .replace('export function apply','export async function apply').replace('result=handler(','result=await handler(').replaceAll('randomUUID()','crypto.randomUUID()')
 assert.match(helpers,/result=await handler/)
 // Keep the gateway's public input validation under the synthetic demo identity.
 for(const marker of ['export function requireValue','export function access','export function command']){
  assert.ok(access.includes(marker),'Review changes in core/access.js')
 }
 const validator=access.slice(access.indexOf('export function requireValue'),access.indexOf('export function access'))+
 'const permitted=()=>true,bind=()=>{},randomUUID=()=>crypto.randomUUID()\n'+access.slice(access.indexOf('export function command'))
 const virtual={'demo:validator':validator,'node:crypto':'export const randomUUID=()=>crypto.randomUUID()'}
 const ui=get('core/ui.jsx').replaceAll("fetch('/api',","localRequest(")
 assert.equal(ui.match(/localRequest\(/g).length,2)
 assert.ok(!ui.includes('fetch('))
 const config={absWorkingDir:repo,write:false,metafile:true,platform:'browser',target:'es2022',bundle:true,minify:true,legalComments:'none',
 define:{PROJECT_SLUG:JSON.stringify(slug),'process.env.NODE_ENV':'"production"'},
 stdin:{contents:"import {localRequest} from 'demo:runtime'\n"+ui,resolveDir:join(repo,'core'),loader:'jsx',sourcefile:'ui.jsx'},
 plugins:[{name:'synthetic-browser',setup(b){
  b.onResolve({filter:/^demo:runtime$/},()=>({path:join(here,'runtime.js')}))
  b.onResolve({filter:/^demo:app$/},()=>({path:join(repo,'app','app.js')}))
  b.onResolve({filter:/^(demo:db|\.\.\/core\/db\.js)$/},()=>({path:join(repo,'core','db.js')}))
  b.onLoad({filter:/[\\/]core[\\/]db\.js$/},()=>({contents:helpers}))
  b.onResolve({filter:/^(demo:validator|node:crypto)$/},({path})=>({path,namespace:'shim'}))
  b.onLoad({filter:/.*/,namespace:'shim'},({path})=>({contents:virtual[path]}))
 }}]}
 const result=await es.build(config)
 es.stop()
 const inputs=Object.keys(result.metafile.inputs).map(x=>x.replaceAll('\\','/'))
 for(const n of Object.keys(app.services))assert.ok(inputs.includes('app/'+n+'.js'))
 for(const f of inputs){
  assert.ok(!f.startsWith('../')&&!f.includes('/../'),'External input: '+f)
 }
 const deps=[...new Set(inputs.filter(n=>n.startsWith('node_modules/')).map(n=>n.split('/')[1]))].sort()
 assert.deepEqual(deps,['react','react-dom','scheduler'])
 put('notices.txt',deps.map(n=>n+' '+JSON.parse(get('node_modules/'+n+'/package.json')).version+'\n'+get('node_modules/'+n+'/LICENSE')).join('\n\n'))
 put('app.js',result.outputFiles[0].contents)
 put('style.css',get('core/style.css')+'\n'+src(join(here,'demo.css')))
 const links=steps.map(([op],i)=>{
  const match=forms.filter(f=>f[1]===op);assert.equal(match.length,1)
  return '<button type="button" data-open="'+op+'">'+(i+1)+'. '+escape(match[0][2])+'</button>'
 }).join('\n')
 const title=escape(app.title)
 put('index.html','<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
 '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src data:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">'+
 '<link rel="icon" href="data:,"><link rel="stylesheet" href="./style.css?v='+files['style.css'].sha256.slice(0,12)+'"><title>'+title+' · Browser demo</title></head><body>'+
 '<aside id="lab"><div class="bar"><span class="tag">Browser demo · Synthetic data only</span><button id="reset" type="button">Reset demo</button></div>'+
 '<p class="note">Simulated services · No server database or real transactions. <span id="persistence">Saved in this tab through reloads.</span> Do not enter personal data.</p>'+
 '<details><summary>Try the sample workflow</summary><p>Start with a fresh demo. Jump to each form in order, review the sample values, then submit it yourself. You can also change them. Wait for delayed steps to finish.</p><div class="steps">'+links+'</div>'+
 '<p>This preview uses the project’s React UI and domain rules. Events run locally. Authentication, SQL and multi-user behavior are omitted. <a href="./notices.txt">Library notices</a></p></details></aside>'+
 '<main id="root"><noscript>Enable JavaScript to use this demo.</noscript></main><script src="./app.js?v='+files['app.js'].sha256.slice(0,12)+'"></script></body></html>\n')
 put('.nojekyll','')
 assert.deepEqual(readdirSync(dist).sort(),Object.keys(files).sort())
 const actual=Object.fromEntries(Object.entries(files).map(([name,v])=>[name,v.sha256]))
 const expected=JSON.parse(src(join(here,'sha256.json')))
 if(process.argv.includes('--check')||process.argv.includes('--preview')){
  assert.deepEqual(actual,expected,'Demo files differ from the reviewed version')
  console.log('PASS',slug,'five reviewed files')
 }else console.log(JSON.stringify(actual,null,2))
 if(!process.argv.includes('--preview'))return
 const types={'index.html':'text/html','app.js':'text/javascript','style.css':'text/css','notices.txt':'text/plain'}
 const prefix='/'+slug+'/'
 const server=createServer((req,res)=>{
  const path=req.url.split('?')[0]
  const file=path.slice(prefix.length)||'index.html'
  if(req.method!=='GET'||!path.startsWith(prefix)||!Object.hasOwn(types,file)){
   res.writeHead(404);return res.end()
  }
  res.writeHead(200,{'Content-Type':types[file]+'; charset=utf-8','Cache-Control':'no-store'})
  res.end(readFileSync(join(dist,file)))
 })
 server.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+prefix))
}
const slug=JSON.parse(src(join(dirname(here),'package.json'))).name
await build(slug)
