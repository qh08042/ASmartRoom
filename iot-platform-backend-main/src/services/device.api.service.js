// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceDao = require('../dao/device.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { decorateDeviceList, decorateDeviceRuntime } = require('./device-runtime-live.service')

/**
 * 文件作用：设备 API Service，负责设备档案管理、实时状态装饰和用户鸟舍权限过滤。
 * 所属流程：设备管理页面 -> 权限校验 -> DAO 查询/更新 -> 前端展示。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resolveScopedBirdhouseNo(currentUser) {
  // 管理员可查看全部鸟舍，普通用户只能查看绑定鸟舍。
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
function assertDeviceAccess(device, currentUser) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const scopedBirdhouseNo = resolveScopedBirdhouseNo(currentUser)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (scopedBirdhouseNo && Number(device.birdhouseNo) !== scopedBirdhouseNo) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(403, 'Forbidden')
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function assertAdmin(currentUser) {
  // 设备新增、编辑、删除会影响平台档案，仅管理员允许执行。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentUser || currentUser.role !== 'admin') {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(403, 'Admin permission required')
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listDevices(query, currentUser) {
  // 列表先按 DAO 条件查询，再按实时窗口重新计算在线/离线状态。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const scopedBirdhouseNo = resolveScopedBirdhouseNo(currentUser)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const filters = { ...query }
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const expectedStatus = filters.status

  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  delete filters.status

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (scopedBirdhouseNo) {
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    filters.birdhouseNo = scopedBirdhouseNo
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const devices = decorateDeviceList(await deviceDao.listDevices(filters))

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!expectedStatus) {
    // 返回当前函数处理结果，供调用方继续使用。
    return devices
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return devices.filter((device) => device.status === expectedStatus)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getDevice(deviceId, currentUser) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const device = await deviceDao.findByDeviceId(deviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Device not found')
  }

  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  assertDeviceAccess(device, currentUser)
  // 返回当前函数处理结果，供调用方继续使用。
  return decorateDeviceRuntime(device)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function createDevice(payload, currentUser) {
  // 新建设备只创建档案，实时值等待 PT 后续上报。
  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  assertAdmin(currentUser)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!payload.device_id) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'device_id is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!payload.device_name?.trim()) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'device_name is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!payload.device_type?.trim()) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'device_type is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!payload.birdhouse_no) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'birdhouse_no is required')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const existingDevice = await deviceDao.findByDeviceId(payload.device_id)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (existingDevice) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(409, 'device_id already exists')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return deviceDao.createDevice({
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: Number(payload.device_id),
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceName: payload.device_name.trim(),
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceType: payload.device_type.trim(),
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: Number(payload.birdhouse_no),
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: 'offline',
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    lastValue: null,
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    unit: payload.unit ?? null,
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    lastTime: null
  })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateDevice(deviceId, payload, currentUser) {
  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  assertAdmin(currentUser)

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const currentDevice = await deviceDao.findByDeviceId(deviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentDevice) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Device not found')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.device_id !== undefined && Number(payload.device_id) !== Number(deviceId)) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const existingDevice = await deviceDao.findByDeviceId(payload.device_id)
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (existingDevice) {
      // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
      throw new AppError(409, 'device_id already exists')
    }
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const updatePayload = {}

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.device_id !== undefined) updatePayload.deviceId = Number(payload.device_id)
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.device_name !== undefined) updatePayload.deviceName = payload.device_name.trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.device_type !== undefined) updatePayload.deviceType = payload.device_type.trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.birdhouse_no !== undefined) updatePayload.birdhouseNo = Number(payload.birdhouse_no)
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.unit !== undefined) updatePayload.unit = payload.unit

  // 返回当前函数处理结果，供调用方继续使用。
  return deviceDao.updateDeviceByDeviceId(deviceId, updatePayload)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function deleteDevice(deviceId, currentUser) {
  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  assertAdmin(currentUser)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const deleted = await deviceDao.deleteDeviceByDeviceId(deviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!deleted) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Device not found')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return true
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getLatestStatus(deviceId, currentUser) {
  // 返回设备最新状态和最新一条遥测记录，用于详情页判断 telemetryFresh。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const device = await deviceDao.findLatestStatus(deviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Device not found')
  }

  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  assertDeviceAccess(device, currentUser)
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ...decorateDeviceRuntime(device),
    // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    telemetryFresh: device.recordTime ? decorateDeviceRuntime({ ...device, lastTime: device.recordTime }).runtimeFresh : false
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listDevices,
  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getDevice,
  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  createDevice,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateDevice,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  deleteDevice,
  // 执行 device.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getLatestStatus
}
