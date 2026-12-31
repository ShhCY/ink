import DefaultTheme from 'vitepress/theme'
import {h} from 'vue'
import Sidebar from './Sidebar.vue'
import Directory from './Directory.vue'
import './style.css'
export default {...DefaultTheme,
 Layout:()=>h(DefaultTheme.Layout,null,{'sidebar-nav-before':()=>h(Sidebar)}),
 enhanceApp({app}){app.component('Directory',Directory)}
}
