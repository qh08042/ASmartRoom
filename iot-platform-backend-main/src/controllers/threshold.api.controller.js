// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const thresholdService = require('../services/threshold.api.service')

/**
 * 文件作用：阈值 Controller，负责自动联动规则的查询和修改接口转发。
 * 所属流程：控制中心阈值配置 -> Controller -> Service 校验并更新规则。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function list(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await thresholdService.listThresholds(req.query)
    // 执行 threshold.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Threshold list fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 threshold.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function detail(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await thresholdService.getThreshold(req.params.id)
    // 执行 threshold.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Threshold detail fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 threshold.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

/**
 * 更新阈值规则。
 * 该接口在路由层限制为管理员访问，Controller 只负责转交 id 和请求体。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function update(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await thresholdService.updateThreshold(req.params.id, req.body)
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    success(res, result, 'Threshold updated successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 threshold.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 threshold.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  list,
  // 执行 threshold.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  detail,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  update
}
