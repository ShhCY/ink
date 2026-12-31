import {defineConfig} from 'vitepress'
import tree from '../../.cache/tree.json'
export default defineConfig({
 title:'ink',lang:'zh-CN',base:'/ink/',srcDir:'content',
 themeConfig:{tree,sidebar:[{text:'首页',link:'/'}],
 outline:{level:[2,3],label:'本页目录'},sidebarMenuLabel:'目录',returnToTopLabel:'返回顶部',docFooter:{prev:false,next:false},
 search:{provider:'local',options:{
 miniSearch:{options:{tokenize:s=>s.toLowerCase().match(/[\u3400-\u9fff]|[a-z0-9]+/g)||[]},searchOptions:{combineWith:'AND',prefix:true}},
 locales:{root:{translations:{button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},modal:{noResultsText:'没有匹配的文档',resetButtonTitle:'清空',footer:{selectText:'打开',navigateText:'切换',closeText:'关闭'}}}}}
 }}
 } as any
})
