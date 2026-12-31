<script setup>
import {ref,reactive,watch,onMounted,onUnmounted} from 'vue'
import {useData,withBase} from 'vitepress'
import {Menu,Search,Type,Maximize,Minimize,X,Minus,Plus,Sun,Moon,Monitor} from 'lucide-vue-next'
import {library,recent} from './library'
const {url,path,current,book}=library()
const {isDark,page}=useData()
const defaults={mode:'系统',size:16,line:1.85,width:700}
const prefs=reactive({...defaults})
const focus=ref(false),settings=ref(false),photo=ref(''),zoom=ref(false),message=ref('')
let media,active='',ready=false,timer,notice
function read(key,fallback){
 try{return JSON.parse(localStorage.getItem('ink:'+key))??fallback}catch{return fallback}
}
function save(key,data){
 try{localStorage.setItem('ink:'+key,JSON.stringify(data))}catch{}
}
function apply(){
 isDark.value=prefs.mode==='系统'?media.matches:prefs.mode==='深色'
 const style=document.documentElement.style
 style.setProperty('--reading-size',prefs.size+'px')
 style.setProperty('--leading',String(prefs.line))
 // Preserve the three saved width presets while adapting to larger displays.
 style.setProperty('--measure',prefs.width===570?'570px':prefs.width===880?'100%':'clamp(700px,60vw,1440px)')
 save('prefs',prefs)
}
function toggle(){
 focus.value=!focus.value
 document.documentElement.classList.toggle('focus',focus.value)
 settings.value=false
}
function menu(){document.querySelector('.VPLocalNav .menu')?.click()}
function search(){settings.value=false;document.querySelector('.DocSearch-Button')?.click()}
function hide(){photo.value='';zoom.value=false;settings.value=false}
function key(e){
 if(e.key==='Escape'){
  if(settings.value||photo.value)hide()
  else if(focus.value&&!document.querySelector('.VPLocalSearchBox'))toggle()
 }
 if(e.key==='F8'&&book.value){e.preventDefault();toggle()}
}
function storeLocation(){
 if(ready&&active) save('position:'+active,window.scrollY)
}
function visit(){
 clearTimeout(timer)
 ready=false
 active=''
 hide()
 if(!book.value&&focus.value)toggle()
 const n=current.value
 if(!n||(n.items&&!n.manual))return
 const link=url.value
 recent.value=[{title:page.value.title||n.text,book:book.value.text,link,time:Date.now()},...recent.value.filter(r=>r.link!==link)].slice(0,30)
 save('recent',recent.value)
 timer=setTimeout(()=>{
  active=link
  if(!location.hash&&scrollY<3)window.scrollTo(0,read('position:'+link,0))
  ready=true
 },130)
}
async function click(e){
 const img=e.target.closest('.vp-doc img')
 if(img&&!img.closest('a')){photo.value=img.src;return}
 const anchor=e.target.closest('.vp-doc .header-anchor')
 if(anchor){
  try{await navigator.clipboard.writeText(anchor.href);message.value='章节链接已复制'}
  catch{message.value='可从地址栏复制章节链接'}
  clearTimeout(notice);notice=setTimeout(()=>message.value='',2000)
 }
}
onMounted(()=>{
 media=matchMedia('(prefers-color-scheme: dark)')
 Object.assign(prefs,read('prefs',{}))
 recent.value=read('recent',[])
 apply();visit()
 media.addEventListener('change',apply)
 window.addEventListener('keydown',key)
 window.addEventListener('scroll',storeLocation,{passive:true})
 document.addEventListener('click',click)
})
watch(prefs,()=>{if(media)apply()})
watch(url,()=>{if(media)visit()},{flush:'post'})
onUnmounted(()=>{
 clearTimeout(timer);clearTimeout(notice)
 media?.removeEventListener('change',apply)
 window.removeEventListener('keydown',key)
 window.removeEventListener('scroll',storeLocation)
 document.removeEventListener('click',click)
})
</script>
<template>
<header class="bar">
<button v-if="book" class="mobile-menu" aria-label="知识库目录" @click="menu"><Menu/></button>
<a class="wordmark" :href="withBase('/')">ink</a>
<nav class="crumbs"><span v-if="!book">首页</span><a v-for="n in path" :href="withBase(n.link)">{{n.text}}</a></nav>
<div class="actions">
<button title="全站搜索 (Ctrl K)" aria-label="全站搜索" @click="search"><Search/></button>
<button title="阅读设置" aria-label="阅读设置" :aria-expanded="settings" @click="settings=!settings"><Type/></button>
<button v-if="book" :title="focus?'退出专注 (F8)':'专注模式 (F8)'" :aria-label="focus?'退出专注':'专注模式'" @click="toggle"><component :is="focus?Minimize:Maximize"/></button>
</div>
</header>
<div v-if="book&&path.length>1" class="mobile-path"><a v-for="n in path.slice(0,-1).slice(-2)" :href="withBase(n.link)">{{n.text}}</a></div>
<div v-if="settings" class="shade" @click.self="hide">
<section class="prefs" role="dialog" aria-label="阅读设置">
<header>阅读设置<button aria-label="关闭设置" @click="hide"><X/></button></header>
<div class="choices"><button v-for="(icon,n) in {浅色:Sun,深色:Moon,系统:Monitor}" :aria-pressed="prefs.mode===n" @click="prefs.mode=n"><component :is="icon" :size="16"/>{{n}}</button></div>
<label>字号 <output>{{prefs.size}} px</output></label>
<div class="slider"><button aria-label="缩小字号" :disabled="prefs.size<=14" @click="prefs.size--"><Minus/></button><input type="range" min="14" max="24" aria-label="字号" v-model.number="prefs.size"><button aria-label="放大字号" :disabled="prefs.size>=24" @click="prefs.size++"><Plus/></button></div>
<label>行间距</label>
<div class="choices"><button v-for="(v,n) in {紧凑:1.55,标准:1.85,宽松:2.15}" :aria-pressed="prefs.line===v" @click="prefs.line=v">{{n}}</button></div>
<div class="width-choice"><label>正文宽度</label>
<div class="choices"><button v-for="(v,n) in {窄:570,标准:700,宽:880}" :aria-pressed="prefs.width===v" @click="prefs.width=v">{{n}}</button></div></div>
<button class="reset" @click="Object.assign(prefs,defaults)">恢复默认设置</button>
</section></div>
<div v-if="photo" class="viewer" @click.self="hide"><button aria-label="关闭图片" @click="hide"><X/></button><img :src="photo" alt="放大图片" @click="zoom=!zoom" :class="{zoom}"></div>
<div class="notice" v-if="message" role="status">{{message}}</div>
</template>
