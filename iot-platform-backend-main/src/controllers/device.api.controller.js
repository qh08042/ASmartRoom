// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceService = require('../services/device.api.service')

/**
 * 文件作用：设备 Controller，负责设备列表、详情、档案维护和最新状态接口转发。
 * 所属流程：设备管理页面 -> Controller 接收请求 -> Service 校验权限和业务规则。
 */

/**
 * 查询设备列表。
 * 管理员可查看全部鸟舍，普通用户的鸟舍范围由 Service 根据 req.user 过滤。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function list(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await deviceService.listDevices(req.query, req.user)
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Device list fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function detail(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await deviceService.getDevice(req.params.deviceId, req.user)
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Device detail fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function create(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await deviceService.createDevice(req.body, req.user)
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Device created successfully', 201)
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function update(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await deviceService.updateDevice(req.params.deviceId, req.body, req.user)
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    success(res, result, 'Device updated successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function remove(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await deviceService.deleteDevice(req.params.deviceId, req.user)
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    success(res, null, 'Device deleted successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

/**
 * 查询单台设备最新运行状态，用于设备详情页展示实时值和遥测新鲜度。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function latestStatus(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await deviceService.getLatestStatus(req.params.deviceId, req.user)
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Latest device status fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  list,
  // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  detail,
  // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  create,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  update,
  // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  remove,
  // 执行 device.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  latestStatus
}
