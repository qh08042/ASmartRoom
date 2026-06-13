// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import axios from 'axios'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { ElMessage } from 'element-plus'

/**
 * 文件作用：Axios 请求封装，统一后端 API 地址、token 注入和错误处理。
 * 所属流程：页面调用 api -> 请求拦截器携带 token -> 响应拦截器返回 data。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const service = axios.create({
  // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
  baseURL: `${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/api/v1`,
  // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
  timeout: 10000
})

// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
service.interceptors.request.use((config) => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const token = localStorage.getItem('smart-birdhouse-token')
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (token) {
    // 后端鉴权中间件从 Authorization: Bearer token 中解析当前用户身份。
    // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
    config.headers.Authorization = `Bearer ${token}`
  }
  // 返回当前函数处理结果，供调用方继续使用。
  return config
})

// 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
service.interceptors.response.use(
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  (response) => {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const payload = response.data
    // 后端统一响应 code=0 表示成功，非 0 时统一提示错误信息。
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (payload.code !== 0) {
      // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ElMessage.error(payload.message || '请求失败')
      // 返回当前函数处理结果，供调用方继续使用。
      return Promise.reject(new Error(payload.message || 'Request failed'))
    }
    // 返回当前函数处理结果，供调用方继续使用。
    return payload.data
  },
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  (error) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (error.response?.status === 401) {
      // token 过期或无效时清空本地会话并跳回登录页。
      // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
      localStorage.removeItem('smart-birdhouse-token')
      // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
      localStorage.removeItem('smart-birdhouse-user')
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (window.location.pathname !== '/login') {
        // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
        window.location.href = '/login'
      }
    }

    // 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ElMessage.error(error.response?.data?.message || error.message || '请求失败')
    // 返回当前函数处理结果，供调用方继续使用。
    return Promise.reject(error)
  }
)

// 执行 request.js 中的智能鸟舍业务代码，此处根据上下文推测。
export default service
