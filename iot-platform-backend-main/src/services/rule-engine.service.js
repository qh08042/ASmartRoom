// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const crypto = require('node:crypto')

// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('../config')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const amqpService = require('../config/rabbitmq')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceDao = require('../dao/device.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const thresholdDao = require('../dao/threshold.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const alarmDao = require('../dao/alarm.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlDispatchService = require('./control-dispatch.service')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlModeService = require('./control-mode.service')

/**
 * 文件作用：规则引擎，根据遥测值判断温度、湿度、粒子浓度是否异常并触发自动控制。
 * 所属流程：遥测落库完成 -> 读取阈值规则 -> 生成报警 -> 控制执行器联动。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getTurnOnValue(rule) {
  // 返回当前函数处理结果，供调用方继续使用。
  return Number(rule.turnOnValue)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getTurnOffValue(rule) {
  // 返回当前函数处理结果，供调用方继续使用。
  return Number(rule.turnOffValue)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function hasValidThresholds(rule) {
  // 返回当前函数处理结果，供调用方继续使用。
  return Number.isFinite(getTurnOnValue(rule)) && Number.isFinite(getTurnOffValue(rule))
}

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const RULE_DEFINITIONS = {
  // 粒子浓度过高时联动 FFU 风扇，恢复到关闭阈值以下后关闭风扇并恢复报警。
  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  PARTICLE_FAN: {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: 'particle_high',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    level: 'warning',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    suggestedAction: '建议开启FFU风扇并检查通风',
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOn: (value, rule) => value >= getTurnOnValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOff: (value, rule) => value <= getTurnOffValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOnCommand: () => ({ controlCommand: 'set_power', commandPayload: { state: 'on' }, desiredState: 'on' }),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOffCommand: () => ({ controlCommand: 'set_power', commandPayload: { state: 'off' }, desiredState: 'off' })
  },
  // 温度过低时联动空调制热，恢复到关闭阈值以上后关闭空调。
  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  TEMP_HEAT: {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: 'temperature_low',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    level: 'warning',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    suggestedAction: '建议开启热空调提升鸟舍温度',
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOn: (value, rule) => value <= getTurnOnValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOff: (value, rule) => value >= getTurnOffValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOnCommand: () => ({ controlCommand: 'set_mode', commandPayload: { mode: 'heat' }, desiredState: 'heat' }),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOffCommand: () => ({ controlCommand: 'set_mode', commandPayload: { mode: 'off' }, desiredState: 'off' })
  },
  // 温度过高时联动空调制冷，恢复到关闭阈值以下后关闭空调。
  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  TEMP_COOL: {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: 'temperature_high',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    level: 'warning',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    suggestedAction: '建议开启冷空调降低鸟舍温度',
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOn: (value, rule) => value >= getTurnOnValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOff: (value, rule) => value <= getTurnOffValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOnCommand: () => ({ controlCommand: 'set_mode', commandPayload: { mode: 'cool' }, desiredState: 'cool' }),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOffCommand: () => ({ controlCommand: 'set_mode', commandPayload: { mode: 'off' }, desiredState: 'off' })
  },
  // 湿度过低时联动加湿器，恢复到关闭阈值以上后关闭加湿器。
  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  HUMIDITY_HUMIDIFY: {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: 'humidity_low',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    level: 'warning',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    suggestedAction: '建议开启加湿器补充湿度',
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOn: (value, rule) => value <= getTurnOnValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOff: (value, rule) => value >= getTurnOffValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOnCommand: () => ({ controlCommand: 'set_power', commandPayload: { state: 'on' }, desiredState: 'on' }),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOffCommand: () => ({ controlCommand: 'set_power', commandPayload: { state: 'off' }, desiredState: 'off' })
  },
  // 湿度过高时联动除湿器，恢复到关闭阈值以下后关闭除湿器。
  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  HUMIDITY_DEHUMIDIFY: {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: 'humidity_high',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    level: 'warning',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    suggestedAction: '建议开启除湿器降低湿度',
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOn: (value, rule) => value >= getTurnOnValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    shouldTurnOff: (value, rule) => value <= getTurnOffValue(rule),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOnCommand: () => ({ controlCommand: 'set_power', commandPayload: { state: 'on' }, desiredState: 'on' }),
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    buildTurnOffCommand: () => ({ controlCommand: 'set_power', commandPayload: { state: 'off' }, desiredState: 'off' })
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeDeviceState(value) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalized = String(value || '')
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    .trim()
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    .toLowerCase()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalized === 'cooling') return 'cool'
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalized === 'heating') return 'heat'
  // 返回当前函数处理结果，供调用方继续使用。
  return normalized
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findTargetDevice(birdhouseNo, deviceType) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const devices = await deviceDao.listDevices({
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceType
  })

  // 返回当前函数处理结果，供调用方继续使用。
  return devices[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function ensureAlarmActive(sensorDevice, rule, definition, value, recordTime) {
  // 已存在活动报警时不重复插入，保持报警列表清晰。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const currentAlarm = await alarmDao.findActiveAlarm({
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: sensorDevice.deviceId,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: sensorDevice.birdhouseNo,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: definition.alarmType
  })

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (currentAlarm) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      action: 'existing',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      alarm: currentAlarm
    }
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const alarm = await alarmDao.createAlarm({
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: sensorDevice.deviceId,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: sensorDevice.birdhouseNo,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: definition.alarmType,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    currentValue: value,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    thresholdValue: getTurnOnValue(rule),
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    level: definition.level,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    suggestedAction: definition.suggestedAction,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: 'active',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmTime: recordTime
  })

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    action: 'created',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarm
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function resolveAlarm(sensorDevice, definition) {
  // 指标恢复到规则范围后，将对应活动报警标记为 resolved。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const currentAlarm = await alarmDao.findActiveAlarm({
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: sensorDevice.deviceId,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: sensorDevice.birdhouseNo,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: definition.alarmType
  })

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentAlarm) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      action: 'none',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      alarm: null
    }
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const alarm = await alarmDao.resolveAlarmById(currentAlarm.id)

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    action: 'resolved',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarm
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildTriggerReason(sensorDevice, rule, value, action) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const thresholdValue = action === 'turn_on' ? getTurnOnValue(rule) : getTurnOffValue(rule)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const comparison = action === 'turn_on' ? 'reached' : 'returned to'

  // 返回当前函数处理结果，供调用方继续使用。
  return `${sensorDevice.metricType || rule.metricType} value ${value} ${comparison} threshold ${thresholdValue}`
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildAutoCommandMessage(sensorDevice, rule, value, recordTime, commandPlan, triggerReason) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const taskId = crypto.randomUUID()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const requestedAt = new Date().toISOString()

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    taskId,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    source: 'rule.auto',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    requestedAt,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    triggeredAt: new Date(recordTime).toISOString(),
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ruleId: rule.id,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ruleCode: rule.ruleCode,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    triggerReason,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: Number(commandPlan.targetDeviceId),
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    command: commandPlan.controlCommand,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    payload: commandPlan.commandPayload,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    operator: {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      username: 'rule_engine'
    },
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    sensor: {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceId: sensorDevice.deviceId,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo: sensorDevice.birdhouseNo,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      metricType: sensorDevice.metricType || rule.metricType,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      value
    }
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function queueOrDispatchAutoCommand(sensorDevice, rule, value, recordTime, commandPlan, triggerReason) {
  // 自动控制优先写入 RabbitMQ，消息不可用且非强制依赖时才同步下发到 PT 网关。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const message = buildAutoCommandMessage(sensorDevice, rule, value, recordTime, commandPlan, triggerReason)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const amqpStatus = amqpService.getStatus()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (amqpStatus.connected) {
    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const publishResult = await amqpService.publish(config.amqp.routingKeys.commandAuto, message, {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        appId: 'smart-birdhouse-backend',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        type: 'auto_command',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        messageId: message.taskId
      })

      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        mode: 'amqp',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        taskId: message.taskId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        publish: publishResult,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        log: {
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          executeResult: 'queued'
        }
      }
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (config.amqp.required) {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.warn(
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          `[AMQP][rule] skipped auto command rule=${rule.ruleCode} device=${commandPlan.targetDeviceId}: ${error.message}`
        )

        // 返回当前函数处理结果，供调用方继续使用。
        return {
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          mode: 'amqp-skip',
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          taskId: message.taskId,
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          triggerReason,
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          skipped: true,
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          reason: `amqp publish failed: ${error.message}`,
          // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          log: {
            // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
            executeResult: 'skipped'
          }
        }
      }
    }
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (config.amqp.required) {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.warn(
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      `[AMQP][rule] skipped auto command rule=${rule.ruleCode} device=${commandPlan.targetDeviceId}: infrastructure unavailable`
    )

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      mode: 'amqp-skip',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      taskId: message.taskId,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      triggerReason,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      skipped: true,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      reason: 'amqp required but unavailable',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      log: {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        executeResult: 'skipped'
      }
    }
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const dispatchResult = await controlDispatchService.executeDeviceCommand({
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId: commandPlan.targetDeviceId,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    source: 'auto',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlCommand: commandPlan.controlCommand,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandPayload: commandPlan.commandPayload,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    operatorName: 'rule_engine'
  })

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ...dispatchResult,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    mode: 'sync-fallback',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    taskId: message.taskId,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    triggerReason
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getDispatchStatus(dispatchResult) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (dispatchResult.mode === 'amqp') return 'queued'
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (dispatchResult.mode === 'amqp-skip' || dispatchResult.log?.executeResult === 'skipped') return 'skipped'
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (dispatchResult.log?.executeResult === 'success' || dispatchResult.log?.executeResult === 'pending') return 'executed'
  // 返回当前函数处理结果，供调用方继续使用。
  return 'failed'
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getCommandPriority(commandPlan) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const desiredState = normalizeDeviceState(commandPlan.desiredState)
  // 返回当前函数处理结果，供调用方继续使用。
  return desiredState === 'off' ? 1 : 2
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function putPendingCommand(context, payload) {
  // 同一目标执行器在一次遥测处理中只保留最高优先级命令，避免开关指令互相覆盖。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const key = String(payload.commandPlan.targetDeviceId)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const nextPriority = getCommandPriority(payload.commandPlan)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const current = context.pendingCommands.get(key)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (current && current.priority > nextPriority) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      queued: false,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      reason: 'higher priority command already planned'
    }
  }

  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  context.pendingCommands.set(key, {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ...payload,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    priority: nextPriority
  })

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    queued: true,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    replaced: Boolean(current)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function dispatchPendingCommands(pendingCommands) {
  // 所有规则评估完成后再统一下发命令，保证同一指标触发的多个规则先完成优先级合并。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const dispatchResults = []

  // 遍历数据集合，逐项处理智能鸟舍相关记录。
  for (const pendingCommand of pendingCommands.values()) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const latestTargetDevice = await deviceDao.findByDeviceId(pendingCommand.commandPlan.targetDeviceId)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      latestTargetDevice &&
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      normalizeDeviceState(latestTargetDevice.lastValue) === normalizeDeviceState(pendingCommand.commandPlan.desiredState)
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ) {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      dispatchResults.push({
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: pendingCommand.rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'target already in desired state',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        action: pendingCommand.action,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: pendingCommand.commandPlan.targetDeviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        desiredState: pendingCommand.commandPlan.desiredState,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason: pendingCommand.triggerReason
      })
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      continue
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const dispatchResult = await queueOrDispatchAutoCommand(
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingCommand.sensorDevice,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingCommand.rule,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingCommand.value,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingCommand.recordTime,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingCommand.commandPlan,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingCommand.triggerReason
    )

    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    dispatchResults.push({
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ruleCode: pendingCommand.rule.ruleCode,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: getDispatchStatus(dispatchResult),
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      action: pendingCommand.action,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId: pendingCommand.commandPlan.targetDeviceId,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      desiredState: pendingCommand.commandPlan.desiredState,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      triggerReason: pendingCommand.triggerReason,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      dispatch: dispatchResult
    })
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return dispatchResults
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function evaluateRule(sensorDevice, rule, value, recordTime, context) {
  // 单条规则评估：先判断阈值，再处理报警，最后根据自动模式和手动覆盖决定是否下发控制。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const definition = RULE_DEFINITIONS[rule.ruleCode]

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!definition) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ruleCode: rule.ruleCode,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: 'skipped',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      reason: 'unsupported rule'
    }
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!hasValidThresholds(rule)) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ruleCode: rule.ruleCode,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: 'skipped',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      reason: 'invalid threshold config'
    }
  }

  // turn_on 与 turn_off 阈值形成回滞区间，减少设备在临界值附近频繁开关。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const onTriggered = definition.shouldTurnOn(value, rule)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const offTriggered = definition.shouldTurnOff(value, rule)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (onTriggered) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const targetDevice = await findTargetDevice(sensorDevice.birdhouseNo, rule.targetDeviceType)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const alarmResult = await ensureAlarmActive(sensorDevice, rule, definition, value, recordTime)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!targetDevice) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'failed',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'target device not found',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!controlModeService.getAutoModeState().enabled) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'auto mode disabled',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (controlModeService.isManualOverrideActive(targetDevice.deviceId)) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'manual override active',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        manualOverride: controlModeService.getManualOverrideInfo(targetDevice.deviceId),
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const commandPlan = {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ...definition.buildTurnOnCommand(),
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId: targetDevice.deviceId
    }
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const triggerReason = buildTriggerReason(sensorDevice, rule, value, 'turn_on')

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (normalizeDeviceState(targetDevice.lastValue) === normalizeDeviceState(commandPlan.desiredState)) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'target already in desired state',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        desiredState: commandPlan.desiredState,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (context?.pendingCommands) {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const pendingResult = putPendingCommand(context, {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        sensorDevice,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        rule,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        value,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        recordTime,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        commandPlan,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        action: 'turn_on'
      })

      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: pendingResult.queued ? 'planned' : 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: pendingResult.reason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        action: 'turn_on',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        desiredState: commandPlan.desiredState,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const dispatchResult = await queueOrDispatchAutoCommand(
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      sensorDevice,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      rule,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      value,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      recordTime,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandPlan,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      triggerReason
    )

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ruleCode: rule.ruleCode,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: getDispatchStatus(dispatchResult),
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      action: 'turn_on',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId: targetDevice.deviceId,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      desiredState: commandPlan.desiredState,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      triggerReason,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      alarm: alarmResult,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      dispatch: dispatchResult
    }
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (offTriggered) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const targetDevice = await findTargetDevice(sensorDevice.birdhouseNo, rule.targetDeviceType)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const alarmResult = await resolveAlarm(sensorDevice, definition)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!targetDevice) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'failed',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'target device not found',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!controlModeService.getAutoModeState().enabled) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'auto mode disabled',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (controlModeService.isManualOverrideActive(targetDevice.deviceId)) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'manual override active',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        manualOverride: controlModeService.getManualOverrideInfo(targetDevice.deviceId),
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const commandPlan = {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ...definition.buildTurnOffCommand(),
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId: targetDevice.deviceId
    }
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const triggerReason = buildTriggerReason(sensorDevice, rule, value, 'turn_off')

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (normalizeDeviceState(targetDevice.lastValue) === normalizeDeviceState(commandPlan.desiredState)) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'target already in desired state',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        desiredState: commandPlan.desiredState,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (context?.pendingCommands) {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const pendingResult = putPendingCommand(context, {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        sensorDevice,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        rule,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        value,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        recordTime,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        commandPlan,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        action: 'turn_off'
      })

      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ruleCode: rule.ruleCode,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: pendingResult.queued ? 'planned' : 'skipped',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: pendingResult.reason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        action: 'turn_off',
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId: targetDevice.deviceId,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        desiredState: commandPlan.desiredState,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        triggerReason,
        // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        alarm: alarmResult
      }
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const dispatchResult = await queueOrDispatchAutoCommand(
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      sensorDevice,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      rule,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      value,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      recordTime,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandPlan,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      triggerReason
    )

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ruleCode: rule.ruleCode,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: getDispatchStatus(dispatchResult),
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      action: 'turn_off',
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId: targetDevice.deviceId,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      desiredState: commandPlan.desiredState,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      triggerReason,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      alarm: alarmResult,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      dispatch: dispatchResult
    }
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ruleCode: rule.ruleCode,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: 'no_action',
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    reason: 'value within keep range'
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function processTelemetry(payload) {
  /**
   * 处理一条已落库的遥测数据。
   * 主要流程：
   * 1. 校验设备和值；
   * 2. 查询当前指标启用的阈值规则；
   * 3. 按规则判断报警和恢复；
   * 4. 汇总自动控制命令并统一下发。
   */
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const deviceId = Number(payload.deviceId)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const metricType = payload.metricType
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const value = Number(payload.value)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const recordTime = payload.recordTime ? new Date(payload.recordTime) : new Date()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const sensorDevice = await deviceDao.findByDeviceId(deviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!sensorDevice) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      processed: false,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      reason: 'sensor device not found'
    }
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (Number.isNaN(value)) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      processed: false,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      reason: 'telemetry value must be a number'
    }
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rules = await thresholdDao.listThresholds({
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    metricType,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    isEnabled: 1
  })

  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  sensorDevice.metricType = metricType

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const results = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const context = {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    pendingCommands: new Map()
  }

  // 遍历数据集合，逐项处理智能鸟舍相关记录。
  for (const rule of rules) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await evaluateRule(sensorDevice, rule, value, recordTime, context)
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    results.push(result)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const dispatchResults = await dispatchPendingCommands(context.pendingCommands)

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    processed: true,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    autoMode: controlModeService.getAutoModeState(),
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    sensor: {
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceId: sensorDevice.deviceId,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceName: sensorDevice.deviceName,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo: sensorDevice.birdhouseNo,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      metricType,
      // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      value
    },
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    results,
    // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    dispatchResults
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 rule-engine.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  processTelemetry
}
