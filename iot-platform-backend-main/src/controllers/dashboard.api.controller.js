// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const dashboardService = require('../services/dashboard-realtime.service')

/**
 * 文件作用：仪表盘 Controller，负责首页概览接口。
 * 所属流程：仪表盘页面 -> 汇总 Service -> 设备、告警和实时指标返回。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function summary(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await dashboardService.getSummary(req.query, req.user)
    // 执行 dashboard.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Dashboard summary fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 dashboard.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 dashboard.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  summary
}
