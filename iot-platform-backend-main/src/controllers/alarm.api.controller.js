// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success } = require('../utils/response')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const alarmService = require('../services/alarm.api.service')

/**
 * 文件作用：报警 Controller，负责报警列表查询请求转发。
 * 所属流程：报警管理页面 -> Controller -> Service 按用户鸟舍范围过滤。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function list(req, res, next) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await alarmService.listAlarms(req.query, req.user)
    // 执行 alarm.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    success(res, result, 'Alarm list fetched successfully')
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 alarm.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(error)
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 alarm.api.controller.js 中的智能鸟舍业务代码，此处根据上下文推测。
  list
}
