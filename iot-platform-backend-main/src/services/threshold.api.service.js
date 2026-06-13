// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const thresholdDao = require('../dao/threshold.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')

/**
 * 文件作用：阈值 API Service，负责阈值规则格式化、校验和更新。
 * 所属流程：控制中心阈值表格 -> 管理员修改 -> 规则引擎读取生效。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeThreshold(row) {
  // 将数据库返回的阈值字段转为数字，便于前端表格和规则引擎直接使用。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!row) {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 threshold.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ...row,
    // 执行 threshold.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    turnOnValue: Number(row.turnOnValue),
    // 执行 threshold.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    turnOffValue: Number(row.turnOffValue),
    // 执行 threshold.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    isEnabled: Number(row.isEnabled)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function pick(payload, snakeKey, camelKey) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload[snakeKey] !== undefined) {
    // 返回当前函数处理结果，供调用方继续使用。
    return payload[snakeKey]
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return payload[camelKey]
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function parseFiniteNumber(value, fieldName) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const numberValue = Number(value)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!Number.isFinite(numberValue)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, `${fieldName} must be a number`)
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return numberValue
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function parseEnabled(value) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const numberValue = Number(value)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (![0, 1].includes(numberValue)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'is_enabled must be 0 or 1')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return numberValue
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listThresholds(query) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await thresholdDao.listThresholds(query)
  // 返回当前函数处理结果，供调用方继续使用。
  return rows.map(normalizeThreshold)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getThreshold(id) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const threshold = await thresholdDao.findById(id)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!threshold) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Threshold config not found')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return normalizeThreshold(threshold)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateThreshold(id, payload = {}) {
  // 仅更新提交的字段，未提交字段保持原配置不变。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const currentConfig = await thresholdDao.findById(id)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentConfig) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Threshold config not found')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const updatePayload = {}
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const ruleCode = pick(payload, 'rule_code', 'ruleCode')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const metricType = pick(payload, 'metric_type', 'metricType')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const turnOnValue = pick(payload, 'turn_on_value', 'turnOnValue')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const turnOffValue = pick(payload, 'turn_off_value', 'turnOffValue')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const targetDeviceType = pick(payload, 'target_device_type', 'targetDeviceType')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const actionOn = pick(payload, 'action_on', 'actionOn')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const actionOff = pick(payload, 'action_off', 'actionOff')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const isEnabled = pick(payload, 'is_enabled', 'isEnabled')

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (ruleCode !== undefined) updatePayload.ruleCode = String(ruleCode).trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (metricType !== undefined) updatePayload.metricType = String(metricType).trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (turnOnValue !== undefined) updatePayload.turnOnValue = parseFiniteNumber(turnOnValue, 'turn_on_value')
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (turnOffValue !== undefined) updatePayload.turnOffValue = parseFiniteNumber(turnOffValue, 'turn_off_value')
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (targetDeviceType !== undefined) updatePayload.targetDeviceType = String(targetDeviceType).trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (actionOn !== undefined) updatePayload.actionOn = String(actionOn).trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (actionOff !== undefined) updatePayload.actionOff = String(actionOff).trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (isEnabled !== undefined) updatePayload.isEnabled = parseEnabled(isEnabled)
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.remark !== undefined) updatePayload.remark = payload.remark

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const updated = await thresholdDao.updateById(id, updatePayload)
  // 返回当前函数处理结果，供调用方继续使用。
  return normalizeThreshold(updated)
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 threshold.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listThresholds,
  // 执行 threshold.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getThreshold,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateThreshold
}
