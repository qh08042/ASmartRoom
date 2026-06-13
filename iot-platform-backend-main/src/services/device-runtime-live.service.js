// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('../config')

/**
 * 文件作用：设备实时状态装饰服务，根据最后上报时间判断在线、离线和数据新鲜度。
 * 所属流程：DAO 返回设备档案 -> 实时窗口判断 -> 前端状态标签展示。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const sensorMetricMap = {
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  temperature_sensor: 'temperature',
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  humidity_sensor: 'humidity',
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  particle_sensor: 'particle'
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function toDate(value) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!value) {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const date = value instanceof Date ? value : new Date(value)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (Number.isNaN(date.getTime())) {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return date
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getRealtimeWindowSeconds() {
  // 离线窗口由配置控制，便于项目展示时调整 PT 上报间隔容忍时间。
  // 返回当前函数处理结果，供调用方继续使用。
  return Math.max(Number(config.deviceOfflineSeconds) || 0, 0)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function isFreshTimestamp(value, now = new Date()) {
  // 当前时间与最后上报时间差超过窗口即视为数据过期。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const date = toDate(value)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!date) {
    // 返回当前函数处理结果，供调用方继续使用。
    return false
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return now.getTime() - date.getTime() <= getRealtimeWindowSeconds() * 1000
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function inferMetricType(deviceType) {
  // 返回当前函数处理结果，供调用方继续使用。
  return sensorMetricMap[deviceType] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function decorateDeviceRuntime(device, now = new Date()) {
  // 将数据库运行态转换为前端可直接展示的在线状态、提示语和指标类型。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device) {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const lastTime = toDate(device.lastTime)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const hasReported = Boolean(lastTime)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const runtimeFresh = hasReported ? isFreshTimestamp(lastTime, now) : false
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const lastSeenSecondsAgo = lastTime ? Math.max(Math.floor((now.getTime() - lastTime.getTime()) / 1000), 0) : null
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const runtimeState = !hasReported ? 'never_reported' : runtimeFresh ? 'fresh' : 'stale'
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const runtimeMessage = !hasReported
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ? 'Waiting for PT report'
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    : runtimeFresh
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ? 'Realtime data is fresh'
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      : 'Realtime data expired'

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ...device,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    lastValue: runtimeFresh ? device.lastValue : null,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    rawStatus: device.status,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: runtimeFresh ? 'online' : 'offline',
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    runtimeFresh,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    runtimeState,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    runtimeMessage,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    lastSeenSecondsAgo,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    hasReported,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    metricType: device.metricType || inferMetricType(device.deviceType) || null
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function decorateDeviceList(devices = [], now = new Date()) {
  // 返回当前函数处理结果，供调用方继续使用。
  return devices.map((device) => decorateDeviceRuntime(device, now))
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildMetricSnapshot(devices, metricType) {
  // 从设备列表中抽取某个指标的最新有效值，用于仪表盘温度、湿度、粒子卡片。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const matchedDevices = devices
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .filter((device) => device.metricType === metricType)
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .sort((left, right) => {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const leftTime = toDate(left.lastTime)?.getTime() || 0
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const rightTime = toDate(right.lastTime)?.getTime() || 0
      // 返回当前函数处理结果，供调用方继续使用。
      return rightTime - leftTime
    })

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const freshDevice = matchedDevices.find((device) => device.runtimeFresh)
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (freshDevice) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      value: freshDevice.lastValue ?? null,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      unit: freshDevice.unit || '',
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      fresh: true,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      stale: false,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceId: freshDevice.deviceId,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceName: freshDevice.deviceName,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo: freshDevice.birdhouseNo,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      lastTime: freshDevice.lastTime || null,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      hint: `鸟舍 ${freshDevice.birdhouseNo} · ${freshDevice.deviceName}`
    }
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const latestDevice = matchedDevices[0]
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (latestDevice) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      value: null,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      unit: latestDevice.unit || '',
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      fresh: false,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      stale: true,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceId: latestDevice.deviceId,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceName: latestDevice.deviceName,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo: latestDevice.birdhouseNo,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      lastTime: latestDevice.lastTime || null,
      // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      hint: latestDevice.lastTime ? '最近数据已过期，等待 PT 再次上报' : '暂无实时数据，等待 PT 上报'
    }
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    value: null,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    unit: '',
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fresh: false,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    stale: false,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: null,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceName: null,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: null,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    lastTime: null,
    // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    hint: '暂无实时数据，等待 PT 上报'
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  buildMetricSnapshot,
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  decorateDeviceList,
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  decorateDeviceRuntime,
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getRealtimeWindowSeconds,
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  inferMetricType,
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  isFreshTimestamp,
  // 执行 device-runtime-live.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  toDate
}
