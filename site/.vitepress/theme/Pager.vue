<script setup>
import {computed} from 'vue'
import {withBase} from 'vitepress'
import {library,articles} from './library'
const {book,url}=library()
const pair=computed(()=>{
 const list=book.value?articles(book.value):[]
 const i=list.findIndex(n=>n.link===url.value)
 return i<0?[]:[list[i-1],list[i+1]]
})
</script>
<template>
<nav v-if="pair.some(Boolean)" class="pager"><template v-for="(n,i) in pair"><a v-if="n" :href="withBase(n.link)" :class="{next:i}"><small>{{i?'下一篇 →':'← 上一篇'}}</small>{{n.text}}</a></template></nav>
</template>
