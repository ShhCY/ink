import DefaultTheme from 'vitepress/theme'
import {h} from 'vue'
import Sidebar from './Sidebar.vue'
import Directory from './Directory.vue'
import Reader from './Reader.vue'
import Pager from './Pager.vue'
import './style.css'
export default {...DefaultTheme,
 Layout:()=>h(DefaultTheme.Layout,null,{
  'layout-top':()=>h(Reader),
  'sidebar-nav-before':()=>h(Sidebar),
  'doc-after':()=>h(Pager)
 }),
 enhanceApp({app}){app.component('Directory',Directory)}
}
