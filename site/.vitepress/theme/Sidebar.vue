<script setup>
import {withBase} from 'vitepress'
import {ArrowLeft} from 'lucide-vue-next'
import {library} from './library'
import Branch from './Branch.vue'
const {book}=library()
</script>
<template>
<div v-if="book" class="ink-tree">
<a class="back" :href="withBase('/')"><ArrowLeft :size="17"/>全部知识库</a>
<a class="book-title" :href="withBase(book.link)">{{book.text}}</a>
<Branch v-for="n in book.items" :key="n.link" :node="n"/>
</div>
</template>
