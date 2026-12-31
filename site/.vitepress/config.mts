import {defineConfig} from 'vitepress'
import tree from '../../.cache/tree.json'
export default defineConfig({
 title:'ink',lang:'zh-CN',base:'/ink/',srcDir:'content',
 markdown: {
  config(md) {
   // Render after slug generation. Both VitePress outlines read the heading text.
   const open = md.renderer.rules.heading_open
   md.renderer.rules.heading_open = (tokens, i, options, env, renderer) => {
    const html = open ? open(tokens, i, options, env, renderer) : renderer.renderToken(tokens, i, options)
    const section = tokens[i].meta?.inkSection
    return section ? html + section + ' ' : html
   }
   md.core.ruler.push('ink-sections', ({tokens}) => {
    const levels: {depth: number, count: number}[] = []
    tokens.forEach((token, i) => {
     if (token.type !== 'heading_open' || token.level !== 0) return
     const depth = Number(token.tag.slice(1))
     while (levels.length && levels.at(-1)!.depth > depth) levels.pop()
     if (depth === 1) return
     if (levels.at(-1)?.depth !== depth) levels.push({depth, count: 0})
     levels.at(-1)!.count++
     const title = tokens[i+1]?.content.trim() || ''
     if (/^(?:\d+(?:\.\d+)*(?:[.、．)）]|\s)|第[一二三四五六七八九十百零\d]+[章节篇]|[一二三四五六七八九十]+、)/.test(title)) return
     token.meta = {...token.meta, inkSection: levels.map(l => l.count).join('.')}
    })
   })
  }
 },
 themeConfig:{tree,sidebar:[{text:'首页',link:'/'}],
 outline:{level:[2,6],label:'本页目录'},sidebarMenuLabel:'目录',returnToTopLabel:'返回顶部',docFooter:{prev:false,next:false},
 search:{provider:'local',options:{
 miniSearch:{options:{tokenize:s=>s.toLowerCase().match(/[\u3400-\u9fff]|[a-z0-9]+/g)||[]},searchOptions:{combineWith:'AND',prefix:true}},
 locales:{root:{translations:{button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},modal:{noResultsText:'没有匹配的文档',resetButtonTitle:'清空',footer:{selectText:'打开',navigateText:'切换',closeText:'关闭'}}}}}
 }}
 } as any
})
