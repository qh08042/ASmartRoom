// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import request from '../utils/request'

/**
 * 文件作用：认证接口封装，对应后端 /auth 模块。
 * 所属流程：登录/注册页面 -> auth API -> 后端签发 token 或返回用户资料。
 */
// 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function loginApi(data) {
  // 登录成功后返回 token 和用户信息，供 auth store 保存。
  // 返回当前函数处理结果，供调用方继续使用。
  return request.post('/auth/login', data)
}

// 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function registerApi(data) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.post('/auth/register', data)
}

// 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchProfileApi() {
  // 读取当前登录用户资料，需要请求拦截器自动携带 token。
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get('/auth/profile')
}
