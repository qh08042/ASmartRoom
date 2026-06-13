// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const telemetryDao = require('../dao/telemetry.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceDao = require('../dao/device.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')

/**
 * 文件作用：遥测 API Service，负责历史数据查询前的设备存在性和鸟舍权限校验。
 * 所属流程：设备详情页 -> 权限校验 -> DAO 查询 telemetry_data。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function assertDeviceAccess(device, currentUser) {
  // 普通用户只能查看自己绑定鸟舍下设备的遥测历史。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentUser || currentUser.role === 'admin') {
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const birdhouseNo = Number(currentUser.birdhouseNo ?? currentUser.birdhouse_no)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!birdhouseNo) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(403, 'Current user is not bound to a birdhouse')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (Number(device.birdhouseNo) !== birdhouseNo) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(403, 'Forbidden')
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getDeviceHistory(deviceId, filters, currentUser) {
  // 先确认设备存在并校验访问权限，再查询历史遥测数据。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const device = await deviceDao.findByDeviceId(deviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Device not found')
  }

  // 执行 telemetry.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  assertDeviceAccess(device, currentUser)

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const items = await telemetryDao.listHistory(deviceId, filters)

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 telemetry.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    device,
    // 执行 telemetry.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    items
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 telemetry.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getDeviceHistory
}
