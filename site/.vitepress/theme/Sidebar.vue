<script setup>
import {useData} from 'vitepress'
import Branch from './Branch.vue'
const {theme}=useData()
</script>
<template>
<div class="ink-tree">
<Branch :node="{text:'首页',link:'/'}"/>
<Branch v-for="n in theme.tree" :key="n.text" :node="n"/>
</div>
</template>
