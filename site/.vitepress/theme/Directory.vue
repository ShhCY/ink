<script setup>
import {computed} from 'vue'
import {withBase} from 'vitepress'
import {BookOpen,FileText,Folder} from 'lucide-vue-next'
import {library,articles,recent} from './library'
const {tree,current}=library()
const history=computed(()=>recent.value.filter(r=>tree.value.some(b=>articles(b).some(a=>a.link===r.link))).slice(0,5))
function age(time){
 const m=Math.floor((Date.now()-time)/60000)
 return m<1?'刚刚':m<60?m+' 分钟前':m<1440?Math.floor(m/60)+' 小时前':m<2880?'昨天':Math.floor(m/1440)+' 天前'
}
</script>
<template>
<div v-if="current" class="catalog">
<h1>{{current.text}}</h1>
<a v-for="item in current.items" :href="withBase(item.link)" class="paper">
<component :is="item.items?Folder:FileText" :size="19"/>{{item.text}}
</a>
</div>
<main v-else class="home">
<h1>最近阅读</h1>
<div v-if="!history.length" class="empty">打开文档后，最近阅读的内容会显示在这里。</div>
<a v-for="r in history" :key="r.link" class="paper" :href="withBase(r.link)">
<FileText :size="20"/><strong>{{r.title}}</strong><span>{{r.book}}</span><time>{{age(r.time)}}</time>
</a>
<h2>全部知识库</h2>
<div class="shelves">
<a v-for="b in tree" :key="b.link" :href="withBase(b.link)">
<BookOpen :size="33" :stroke-width="1.55"/><div>{{b.text}}<small>{{articles(b).length}} 篇文档</small></div>
</a>
</div>
</main>
</template>
