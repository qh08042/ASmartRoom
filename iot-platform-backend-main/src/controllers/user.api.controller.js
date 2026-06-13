// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const userService = require('../services/user.api.service')

/**
 * 文件作用：用户 Controller，负责管理员用户管理接口转发。
 * 所属流程：用户管理页面 -> Controller -> Service 维护账号、角色与绑定鸟舍。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function list(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await userService.listUsers(req.query)
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'User list fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function detail(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await userService.getUser(req.params.id)
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'User detail fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function create(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await userService.createUser(req.body)
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'User created successfully', 201)
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function update(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await userService.updateUser(req.params.id, req.body)
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    success(res, result, 'User updated successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function remove(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await userService.deleteUser(req.params.id)
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    success(res, null, 'User deleted successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  list,
  // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  detail,
  // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  create,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  update,
  // 执行 user.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  remove
}
