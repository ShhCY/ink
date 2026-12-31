<script setup>
import {useData,withBase} from 'vitepress'
import {ref,watch,computed} from 'vue'
import {ChevronRight,Folder,FileText} from 'lucide-vue-next'
const {node}=defineProps(['node'])
const {page}=useData()
const url=computed(()=>'/'+page.value.relativePath.replace(/(^|\/)index\.md$/,'$1').replace(/\.md$/,'.html'))
function includes(n){return n.link===url.value||n.items?.some(includes)}
const open=ref(!!node.items?.some(item=>item.items)||node.items?.length>1)
watch(url,()=>{if(includes(node)&&url.value!=='/')open.value=true},{immediate:true})
</script>
<template>
<div class="branch">
<div class="entry" :class="{active:(!node.items||node.index)&&url===node.link}">
<button v-if="node.items?.length" :aria-expanded="open" :aria-label="node.text" @click="open=!open"><ChevronRight :size="15" :class="{down:open}"/></button>
<a :href="withBase(node.link)" :aria-current="url===node.link&&!node.items?'page':undefined" @click="node.items&&(open=true)">
<component :is="node.items?Folder:FileText" :size="17" :stroke-width="1.65"/>{{node.text}}</a>
</div>
<div v-if="open&&node.items" class="children">
<Branch v-for="child in node.items" :key="child.text" :node="child"/>
</div>
</div>
</template>
