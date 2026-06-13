// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('../config')

/**
 * 文件作用：控制模式服务，维护自动模式开关和手动控制覆盖窗口。
 * 所属流程：手动控制 -> 暂停同设备自动联动；规则引擎 -> 判断是否允许自动控制。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
let autoModeEnabled = config.control.autoModeEnabled
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const manualOverrideMap = new Map()

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function cleanupExpiredOverrides() {
  // 清理过期手动覆盖记录，避免长期阻止规则引擎控制设备。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const now = Date.now()

  // 遍历数据集合，逐项处理智能鸟舍相关记录。
  for (const [deviceId, expiresAt] of manualOverrideMap.entries()) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (expiresAt <= now) {
      // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
      manualOverrideMap.delete(deviceId)
    }
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getAutoModeState() {
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  cleanupExpiredOverrides()

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    enabled: autoModeEnabled,
    // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    manualOverrideSeconds: config.control.manualOverrideSeconds,
    // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    activeManualOverrideDeviceIds: Array.from(manualOverrideMap.keys()).map(Number)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function setAutoMode(enabled) {
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  autoModeEnabled = Boolean(enabled)
  // 返回当前函数处理结果，供调用方继续使用。
  return getAutoModeState()
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function markManualOverride(deviceId, seconds = config.control.manualOverrideSeconds) {
  // 手动控制成功后设置覆盖窗口，窗口内自动规则不会控制同一执行器。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const expiresAt = Date.now() + Math.max(Number(seconds) || 0, 0) * 1000
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  manualOverrideMap.set(String(deviceId), expiresAt)
  // 返回当前函数处理结果，供调用方继续使用。
  return getManualOverrideInfo(deviceId)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function clearManualOverride(deviceId) {
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  manualOverrideMap.delete(String(deviceId))
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function isManualOverrideActive(deviceId) {
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  cleanupExpiredOverrides()
  // 返回当前函数处理结果，供调用方继续使用。
  return manualOverrideMap.has(String(deviceId))
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getManualOverrideInfo(deviceId) {
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  cleanupExpiredOverrides()

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const expiresAt = manualOverrideMap.get(String(deviceId))
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!expiresAt) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      active: false,
      // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceId: Number(deviceId),
      // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      expiresAt: null
    }
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    active: true,
    // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: Number(deviceId),
    // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    expiresAt: new Date(expiresAt).toISOString()
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getAutoModeState,
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  setAutoMode,
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  markManualOverride,
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  clearManualOverride,
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  isManualOverrideActive,
  // 执行 control-mode.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getManualOverrideInfo
}
