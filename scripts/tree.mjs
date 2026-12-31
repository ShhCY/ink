import fs from 'node:fs'
const compare=new Intl.Collator('zh-CN',{numeric:true})
const label=name=>name.replace(/\.md$/,'').replace(/^\d+[.、_ -]+(?=\D)/,'')

// Called only on a fresh staging tree. Synthetic pages never count as articles.
export function scan(root,dir=''){
 const list=[]
 const names=fs.readdirSync(root+dir,{withFileTypes:true}).sort((a,b)=>compare.compare(a.name,b.name))
 for(const f of names){
  if(['index.md','assets'].includes(f.name))continue
  const url=dir+'/'+f.name,text=label(f.name)
  if(f.isDirectory()){
   const items=scan(root,url)
   const manual=fs.existsSync(root+url+'/index.md')
   if(!manual&&!items.length)continue
   if(!manual)fs.writeFileSync(root+url+'/index.md',
    '---\ntitle: '+JSON.stringify(text)+'\noutline: false\nsearch: false\naside: false\n---\n\n<Directory />\n')
   list.push({text,items,manual,link:url+'/'})
  }else if(f.name.endsWith('.md'))list.push({text,link:url.slice(0,-3)+'.html'})
 }
 return list
}
