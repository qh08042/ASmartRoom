// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const authService = require('../services/auth.api.service')

/**
 * 文件作用：认证 Controller，负责接收登录、注册和个人信息请求并调用 Service。
 * 所属流程：前端认证请求 -> Controller 参数转交 -> Service 处理 -> 统一响应。
 */

/**
 * 处理登录请求。
 * 主要流程：
 * 1. 读取用户名和密码；
 * 2. 调用认证 Service 校验账号；
 * 3. 返回 token 和安全用户信息。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function login(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await authService.login(req.body)
    // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Login successful')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function register(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await authService.register(req.body)
    // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Register successful', 201)
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function profile(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await authService.getProfile(req.user)
    // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Profile fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  login,
  // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  register,
  // 执行 auth.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  profile
}
