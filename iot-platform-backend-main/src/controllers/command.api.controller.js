// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const commandService = require('../services/command.api.service')

/**
 * 文件作用：控制 Controller，负责控制日志、手动控制、熄灯和自动模式接口转发。
 * 所属流程：控制中心页面 -> Controller 接收参数 -> Service 组织控制命令。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function list(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await commandService.listCommands(req.query, req.user)
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Command list fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

/**
 * 处理前端手动控制命令。
 * Controller 只转交请求体和当前用户，目标设备权限与下发流程由 Service 判断。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function manualControl(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await commandService.manualControl(req.body, req.user)
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Manual command accepted successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function offAlarm(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await commandService.offAlarm(req.body, req.user)
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Alarm light off command accepted successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getAutoMode(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await commandService.getAutoModeStatus()
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Auto mode status fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateAutoMode(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await commandService.updateAutoMode(req.body, req.user)
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    success(res, result, 'Auto mode updated successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  list,
  // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  manualControl,
  // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  offAlarm,
  // 执行 command.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getAutoMode,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateAutoMode
}
