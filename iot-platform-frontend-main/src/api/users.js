// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import request from '../utils/request'

/**
 * 文件作用：用户接口封装，对应后端 /users 管理员模块。
 * 所属流程：用户管理页面 -> 管理员维护账号、角色和绑定鸟舍。
 */
// 执行 users.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchUserList(params = {}) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get('/users', { params })
}

// 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
export function updateUserApi(id, data) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.put(`/users/${id}`, data)
}

// 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
export function deleteUserApi(id) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.delete(`/users/${id}`)
}
