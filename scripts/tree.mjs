import fs from 'node:fs'
const compare=new Intl.Collator('zh-CN',{numeric:true})
const label=name=>name.replace(/\.md$/,'').replace(/^\d+[.、_ -]+(?=\D)/,'')
export function scan(dir=''){
 const list=[]
 const names=fs.readdirSync('site/content'+dir,{withFileTypes:true}).sort((a,b)=>compare.compare(a.name,b.name))
 for(const f of names){
  if(['index.md','assets'].includes(f.name))continue
  const url=dir+'/'+f.name,text=label(f.name)
  if(f.isDirectory()){
   const items=scan(url)
   const index=fs.existsSync('site/content'+url+'/index.md')
   if(items.length||index)list.push({text,items,index,link:index?url+'/':items[0].link})
  }else if(f.name.endsWith('.md'))list.push({text,link:url.slice(0,-3)+'.html'})
 }
 return list
}
