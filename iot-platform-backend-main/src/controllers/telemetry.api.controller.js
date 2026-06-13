// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const telemetryService = require('../services/telemetry.api.service')

/**
 * 文件作用：遥测 Controller，负责设备历史遥测查询接口参数整理。
 * 所属流程：设备详情页 -> 历史数据查询 -> Service 权限校验和 DAO 查询。
 */

/**
 * 查询指定设备的遥测历史数据。
 * 查询条件包括指标类型、开始时间、结束时间和返回数量。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getDeviceHistory(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await telemetryService.getDeviceHistory(req.params.deviceId, {
      // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
      metricType: req.query.metric_type,
      // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
      startTime: req.query.start_time,
      // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
      endTime: req.query.end_time,
      // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
      limit: req.query.limit
    // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    }, req.user)

    // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Telemetry history fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 telemetry.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getDeviceHistory
}
