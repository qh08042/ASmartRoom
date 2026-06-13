// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import request from '../utils/request'

/**
 * 文件作用：设备接口封装，对应后端 /devices 模块。
 * 所属流程：设备管理/详情/仪表盘页面 -> 设备 API -> 后端设备与遥测数据。
 */
// 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchDeviceList(params = {}) {
  // 查询设备列表，管理员可按鸟舍筛选，普通用户由后端按绑定鸟舍过滤。
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get('/devices', { params })
}

// 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchDeviceDetail(deviceId) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get(`/devices/${deviceId}`)
}

// 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function createDeviceApi(data) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.post('/devices', data)
}

// 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
export function updateDeviceApi(deviceId, data) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.put(`/devices/${deviceId}`, data)
}

// 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
export function deleteDeviceApi(deviceId) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.delete(`/devices/${deviceId}`)
}

// 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchDeviceLatestStatus(deviceId) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get(`/devices/${deviceId}/status/latest`)
}

// 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchDeviceHistory(deviceId, params = {}) {
  // 前端使用 camelCase，后端接口使用 snake_case，这里统一转换查询参数名称。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const query = { ...params }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (query.metricType !== undefined) {
    // 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
    query.metric_type = query.metricType
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    delete query.metricType
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (query.startTime !== undefined) {
    // 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
    query.start_time = query.startTime
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    delete query.startTime
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (query.endTime !== undefined) {
    // 执行 devices.js 中的智能鸟舍业务代码，此处根据上下文推测。
    query.end_time = query.endTime
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    delete query.endTime
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return request.get(`/devices/${deviceId}/telemetry/history`, { params: query })
}
