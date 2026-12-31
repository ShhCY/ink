<script setup>
import {useData,withBase} from 'vitepress'
import {FileText} from 'lucide-vue-next'
const {theme}=useData()
function topics(n){
 if(!n.items?.length)return []
 if(n.items.every(i=>!i.items))return [{...n,articles:n.items}]
 return n.items.flatMap(topics)
}
</script>
<template>
<div class="directory">
<section v-for="n in theme.tree" :key="n.text">
<h2><a :href="withBase(n.link)">{{n.text}}</a></h2>
<div class="topics"><a v-for="child in n.items" :href="withBase(child.link)">{{child.text}}</a></div>
<template v-for="child in n.items">
<div class="papers" v-for="group in child.items?.flatMap(topics)">
<a v-for="(doc,i) in group.articles" :href="withBase(doc.link)"><FileText :size="17"/>{{i===0?group.text+' ':''}}{{doc.text}}</a>
</div>
</template>
</section>
</div>
</template>
