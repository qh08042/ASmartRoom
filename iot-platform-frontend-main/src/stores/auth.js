// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { computed, ref } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { defineStore } from 'pinia'

/**
 * 文件作用：登录态 Store，保存 token、用户角色和绑定鸟舍编号。
 * 所属流程：登录成功 -> 保存会话 -> 页面和请求拦截器复用用户状态。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const TOKEN_KEY = 'smart-birdhouse-token'
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const USER_KEY = 'smart-birdhouse-user'

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function readToken() {
  // 从 localStorage 恢复 token，支持页面刷新后继续保持登录态。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const token = localStorage.getItem(TOKEN_KEY) || ''

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!token || token === 'null' || token === 'undefined') {
    // 返回当前函数处理结果，供调用方继续使用。
    return ''
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return token
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function readUser() {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 返回当前函数处理结果，供调用方继续使用。
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }
}

// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
export const useAuthStore = defineStore('auth', () => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const token = ref(readToken())
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const user = ref(token.value ? readUser() : null)

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const isLoggedIn = computed(() => Boolean(token.value) && Boolean(user.value?.id))
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const role = computed(() => user.value?.role || '')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const displayName = computed(() => user.value?.nickname || user.value?.username || '未登录用户')

  // 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
  function setSession(payload) {
    // 登录后保存 token 和用户信息，后续请求会由 Axios 拦截器自动携带 token。
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    token.value = payload?.token || ''
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    user.value = payload?.user || null

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!token.value || !user.value) {
      // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
      clearSession()
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    localStorage.setItem(TOKEN_KEY, payload.token)
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    localStorage.setItem(USER_KEY, JSON.stringify(payload.user))
  }

  // 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
  function clearSession() {
    // 退出登录或 token 失效时清空本地状态，避免继续访问受保护页面。
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    token.value = ''
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    user.value = null
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    localStorage.removeItem(TOKEN_KEY)
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    localStorage.removeItem(USER_KEY)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (token.value && !user.value) {
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    clearSession()
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    token,
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    user,
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    role,
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    displayName,
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    isLoggedIn,
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    setSession,
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    clearSession
  }
})
