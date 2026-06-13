// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { createApp } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import ElementPlus from 'element-plus'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import 'element-plus/dist/index.css'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import App from './App.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import router from './router'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { pinia } from './stores'

/**
 * 文件作用：Vue 应用入口，注册 Pinia、路由、Element Plus 和图标组件。
 * 所属流程：前端启动 -> 全局插件初始化 -> 挂载智能鸟舍管理系统页面。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const app = createApp(App)

// 注册 Vue 应用插件、组件或挂载点，支撑智能鸟舍前端运行。
app.use(pinia)
// 注册 Vue 应用插件、组件或挂载点，支撑智能鸟舍前端运行。
app.use(router)
// 注册 Vue 应用插件、组件或挂载点，支撑智能鸟舍前端运行。
app.use(ElementPlus, { locale: zhCn })

// 全量注册 Element Plus 图标，供布局菜单和按钮直接使用。
// 遍历数据集合，逐项处理智能鸟舍相关记录。
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  // 注册 Vue 应用插件、组件或挂载点，支撑智能鸟舍前端运行。
  app.component(key, component)
}

// 注册 Vue 应用插件、组件或挂载点，支撑智能鸟舍前端运行。
app.mount('#app')
