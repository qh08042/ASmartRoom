// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceDao = require('../dao/device.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const alarmDao = require('../dao/alarm.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlModeService = require('./control-mode.service')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { buildMetricSnapshot, decorateDeviceList, getRealtimeWindowSeconds } = require('./device-runtime-live.service')

/**
 * 文件作用：实时仪表盘 Service，汇总设备、告警、指标快照和自动模式状态。
 * 所属流程：前端首页 -> 用户鸟舍范围过滤 -> 聚合实时展示数据。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resolveScopedBirdhouseNo(query = {}, currentUser) {
  // 管理员可通过查询参数选择鸟舍，普通用户固定使用账号绑定鸟舍。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentUser || currentUser.role === 'admin') {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (query.birdhouseNo === undefined || query.birdhouseNo === null || query.birdhouseNo === '') {
      // 返回当前函数处理结果，供调用方继续使用。
      return null
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const birdhouseNo = Number(query.birdhouseNo)
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!Number.isInteger(birdhouseNo) || birdhouseNo <= 0) {
      // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
      throw new AppError(400, 'birdhouseNo is invalid')
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return birdhouseNo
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
function buildOverviewCards(devices, activeAlarmCount, autoModeState) {
  // 返回当前函数处理结果，供调用方继续使用。
  return [
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    { key: 'deviceCount', label: 'Device Count', value: devices.length },
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    { key: 'onlineCount', label: 'Online Devices', value: devices.filter((item) => item.status === 'online').length },
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    { key: 'activeAlarmCount', label: 'Active Alarms', value: activeAlarmCount },
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    { key: 'autoMode', label: 'Auto Mode', value: autoModeState.enabled ? 'Enabled' : 'Disabled' }
  ]
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildStats(devices, activeAlarms, autoModeState) {
  // 异常数量同时考虑离线设备和活动告警，便于首页快速判断鸟舍运行风险。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const abnormalDeviceIds = new Set()

  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  devices.forEach((device) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (device.status !== 'online') {
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      abnormalDeviceIds.add(String(device.deviceId))
    }
  })

  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  activeAlarms.forEach((alarm) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (alarm.deviceId !== null && alarm.deviceId !== undefined) {
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      abnormalDeviceIds.add(String(alarm.deviceId))
    }
  })

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const deviceCount = devices.length
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const abnormalCount = Math.min(abnormalDeviceIds.size, deviceCount)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalCount = Math.max(deviceCount - abnormalCount, 0)

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceCount,
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    onlineCount: devices.filter((item) => item.status === 'online').length,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    activeAlarmCount: activeAlarms.length,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    normalCount,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    abnormalCount,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    normalRate: deviceCount ? Math.round((normalCount / deviceCount) * 100) : 0,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    abnormalRate: deviceCount ? Math.round((abnormalCount / deviceCount) * 100) : 0,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    autoModeEnabled: autoModeState.enabled,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    autoModeLabel: autoModeState.enabled ? 'Enabled' : 'Disabled'
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getSummary(query = {}, currentUser) {
  // 并行查询设备和告警数据，减少仪表盘刷新接口等待时间。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const scopedBirdhouseNo = resolveScopedBirdhouseNo(query, currentUser)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const filters = scopedBirdhouseNo ? { birdhouseNo: scopedBirdhouseNo } : {}

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [deviceRows, recentAlarms, activeAlarms] = await Promise.all([
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceDao.listDevices(filters),
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmDao.listAlarms({
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ...filters,
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      limit: 5
    }),
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmDao.listAlarms({
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ...filters,
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: 'active',
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      limit: 500
    })
  // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  ])

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const devices = decorateDeviceList(deviceRows)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const autoModeState = controlModeService.getAutoModeState()

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    scope: {
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo: scopedBirdhouseNo,
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      label: scopedBirdhouseNo ? `Birdhouse ${scopedBirdhouseNo}` : 'All birdhouses',
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      realtimeWindowSeconds: getRealtimeWindowSeconds()
    },
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    cards: buildOverviewCards(devices, activeAlarms.length, autoModeState),
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    stats: buildStats(devices, activeAlarms, autoModeState),
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    current: {
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      temperature: buildMetricSnapshot(devices, 'temperature'),
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      humidity: buildMetricSnapshot(devices, 'humidity'),
      // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      particle: buildMetricSnapshot(devices, 'particle')
    },
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    recentAlarms,
    // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    autoMode: autoModeState
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 dashboard-realtime.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getSummary
}
