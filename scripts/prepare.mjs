import {scan} from "./tree.mjs"
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'

const read=file=>JSON.parse(fs.readFileSync(file,'utf8')).sources
const sources=read('sources.json')
const publicCount=sources.length
if(process.argv.includes('--local')&&fs.existsSync('sources.local.json'))sources.push(...read('sources.local.json'))
fs.mkdirSync('.cache',{recursive:true})
const stage=fs.mkdtempSync('.cache/build-')
const paths=new Set(['index.md','public','404.md'])
function fail(message){throw Error(message)}
function safe(p){
 if(typeof p!=='string'||/^[\/]|:|\\|[?#]/.test(p)||p.split('/').some(s=>s.startsWith('.')&&s!=='.'))fail('非法相对路径 '+p)
 return p
}
function copy(dir,target,assets=false){
 for(const f of fs.readdirSync(dir,{withFileTypes:true})){
  if(f.name.startsWith('.'))continue
  const src=path.join(dir,f.name),dest=path.join(target,safe(f.name))
  if(f.isSymbolicLink())fail('不接受符号链接 '+src)
  if(f.isDirectory()){copy(src,dest,assets||f.name==='assets');continue}
  if(!f.isFile()||!(/\.(png|jpe?g|gif|webp|pdf)$/i.test(f.name)||(!assets&&f.name.endsWith('.md'))))continue
  const key=dest.normalize().toLowerCase()
  if(paths.has(key)||key.startsWith('public/'))fail('目标冲突 '+dest)
  paths.add(key)
  const out=path.join(stage,dest)
  fs.mkdirSync(path.dirname(out),{recursive:true})
  fs.copyFileSync(src,out,fs.constants.COPYFILE_EXCL)
 }
}
function checkout(s){
 const url=new URL(s.repository)
 if(url.protocol!=='https:'||url.username||url.password)fail('请使用 HTTPS 仓库')
 const dir='.cache/'+createHash('sha256').update(url.href).digest('hex')
 const git=(...args)=>execFileSync('git',['-C',dir,...args],{encoding:'utf8'}).trim()
 if(!fs.existsSync(dir))execFileSync('git',['clone','--no-checkout','--depth=1',url.href,dir])
 if(s.branch)git('check-ref-format','refs/heads/'+s.branch)
 git('fetch','--depth=1','origin',s.branch?'refs/heads/'+s.branch:'HEAD')
 git('checkout','--detach','--force','FETCH_HEAD')
 const root=fs.realpathSync(dir),src=fs.realpathSync(path.join(dir,safe(s.path??'.')))
 if(src!==root&&!src.startsWith(root+path.sep))fail('源目录越界')
 return src
}
for(const [i,s] of sources.entries()){
 if(!s.target)fail('缺少 target')
 if(s.type==='local'&&i<publicCount&&s.path!=='examples')fail('本地路径仅允许写入 sources.local.json')
 const root=s.type==='git'?checkout(s):s.type==='local'?s.path:fail('未知来源')
 if(!root||fs.lstatSync(root).isSymbolicLink())fail('无效目录')
 const real=fs.realpathSync(root)
 if(process.cwd()===real||process.cwd().startsWith(real+path.sep)||real.startsWith(path.resolve("site")+path.sep))fail("数据源不能包含工程或来自生成目录")
 copy(root,safe(s.target))
}
const tree=scan(stage)
fs.writeFileSync(path.join(stage,'index.md'),'---\nlayout: page\ntitle: 首页\nsidebar: false\noutline: false\nsearch: false\n---\n\n<Directory />\n')
fs.rmSync('site/content',{recursive:true,force:true})
fs.renameSync(stage,'site/content')
fs.writeFileSync('.cache/tree.json',JSON.stringify(tree))
