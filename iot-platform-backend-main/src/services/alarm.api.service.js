// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const alarmDao = require('../dao/alarm.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')

/**
 * 文件作用：报警 API Service，负责报警列表的用户鸟舍范围过滤。
 * 所属流程：报警管理页面 -> 权限范围解析 -> DAO 查询报警记录。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resolveScopedBirdhouseNo(currentUser) {
  // 管理员可查看全部报警，普通用户只能查看绑定鸟舍报警。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentUser || currentUser.role === 'admin') {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const birdhouseNo = Number(currentUser.birdhouseNo ?? currentUser.birdhouse_no)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!birdhouseNo) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(403, 'Current user is not bound to a birdhouse')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return birdhouseNo
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listAlarms(query, currentUser) {
  // 在前端查询条件基础上追加权限范围，避免普通用户越权查看其他鸟舍。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const scopedBirdhouseNo = resolveScopedBirdhouseNo(currentUser)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const filters = { ...query }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (scopedBirdhouseNo) {
    // 执行 alarm.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    filters.birdhouseNo = scopedBirdhouseNo
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return alarmDao.listAlarms(filters)
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 alarm.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listAlarms
}
