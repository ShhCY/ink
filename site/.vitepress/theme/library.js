import {computed,ref} from 'vue'
import {useData} from 'vitepress'

export const recent=ref([])
export function articles(node){
 return [...(!node.items||node.manual?[node]:[]),...(node.items||[]).flatMap(articles)]
}
export function library(){
 const {theme,page}=useData()
 const tree=computed(()=>theme.value.tree)
 const url=computed(()=>'/'+page.value.relativePath.replace(/(^|\/)index\.md$/,'$1').replace(/\.md$/,'.html'))
 const path=computed(()=>{
  let list=tree.value, trail=[]
  while(list){
   const item=list.find(n=>n.link===url.value||(n.items&&url.value.startsWith(n.link)))
   if(!item)break
   trail.push(item)
   list=item.items
  }
  return trail
 })
 const book=computed(()=>path.value[0])
 const current=computed(()=>path.value.at(-1))
 return {tree,url,path,book,current}
}
