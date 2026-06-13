// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { defineStore } from 'pinia'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { ref } from 'vue'

/**
 * 文件作用：应用级 Store，保存系统名称等全局展示信息。
 * 所属流程：布局组件读取 Store -> 页面统一显示智能鸟舍系统名称。
 */
// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
export const useAppStore = defineStore('app', () => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const systemName = ref('智能鸟舍管理系统')

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    systemName
  }
})
