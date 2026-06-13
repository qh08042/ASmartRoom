// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const crypto = require('node:crypto')

// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('../config')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const amqpService = require('../config/rabbitmq')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const commandDao = require('../dao/command.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceDao = require('../dao/device.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlModeService = require('./control-mode.service')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlDispatchService = require('./control-dispatch.service')

/**
 * 文件作用：控制 API Service，负责前端控制中心的权限过滤、手动控制和自动模式管理。
 * 所属流程：REST 控制请求 -> 用户权限校验 -> RabbitMQ 排队或同步控制分发。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const actuatorTypes = new Set(['air_conditioner', 'dehumidifier', 'humidifier', 'fan'])

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resolveScopedBirdhouseNo(currentUser) {
  // 管理员不限制鸟舍；普通用户只能操作自己绑定的鸟舍。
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
async function findAccessibleTargetDevice(targetDeviceId, currentUser) {
  // 控制目标必须存在、属于当前用户可访问鸟舍，并且必须是执行器。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const device = await deviceDao.findByDeviceId(targetDeviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Target device not found')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const scopedBirdhouseNo = resolveScopedBirdhouseNo(currentUser)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (scopedBirdhouseNo && Number(device.birdhouseNo) !== scopedBirdhouseNo) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(403, 'Forbidden')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!actuatorTypes.has(device.deviceType)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Target device is not a controllable actuator')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return device
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildCompactCommandResponse(value) {
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    value: value ?? null
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeManualRequestPayload(payload) {
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId: Number(payload.target_device_id ?? payload.device_id ?? payload.deviceId),
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlCommand: String(payload.control_command ?? payload.command ?? '')
      // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      .trim(),
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandPayload: payload.command_payload ?? payload.payload ?? {},
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    traceId: payload.trace_id ?? payload.traceId ?? null
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function queueOrExecuteManualCommand(options) {
  // 手动控制优先进入 RabbitMQ；如果消息基础设施允许降级，则直接调用控制分发服务。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const taskId = crypto.randomUUID()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const requestedAt = new Date().toISOString()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const operator = options.currentUser
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ? {
        // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        id: options.currentUser.id,
        // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        username: options.currentUser.username,
        // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        role: options.currentUser.role
      }
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    : null
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const targetDevice = await findAccessibleTargetDevice(options.targetDeviceId, options.currentUser)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const commandMessage = {
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    taskId,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    source: 'rest.manual',
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    requestedAt,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    userId: options.currentUser?.id || null,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    operator,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceId: options.targetDeviceId,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    command: options.controlCommand,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    payload: options.commandPayload,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    traceId: options.traceId,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    requestMeta: options.requestMeta
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const amqpStatus = amqpService.getStatus()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (amqpStatus.connected) {
    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await amqpService.publish(config.amqp.routingKeys.commandManual, commandMessage, {
        // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        appId: 'smart-birdhouse-backend',
        // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        type: 'manual_command',
        // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        messageId: taskId
      })

      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ...buildCompactCommandResponse(targetDevice.lastValue)
      }
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (config.amqp.required) {
        // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
        throw new AppError(503, `AMQP unavailable: ${error.message}`)
      }
    }
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (config.amqp.required) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(503, 'AMQP infrastructure is required but unavailable')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const result = await controlDispatchService.executeDeviceCommand({
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId: options.targetDeviceId,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    source: 'manual',
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlCommand: options.controlCommand,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandPayload: options.commandPayload,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    operatorName: options.currentUser?.username || null
  })

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ...buildCompactCommandResponse(result.device?.lastValue ?? result.desiredState)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listCommands(query, currentUser) {
  // 普通用户查询控制日志时自动追加绑定鸟舍过滤条件。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const filters = { ...query }
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const scopedBirdhouseNo = resolveScopedBirdhouseNo(currentUser)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (scopedBirdhouseNo) {
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    filters.birdhouseNo = scopedBirdhouseNo
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return commandDao.listControlLogs(filters)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function manualControl(payload, currentUser) {
  // 接收前端手动控制请求，统一支持 device_id/deviceId 与 command/control_command 字段。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalizedPayload = normalizeManualRequestPayload(payload)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!normalizedPayload.targetDeviceId) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'device_id is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!normalizedPayload.controlCommand) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'command is required')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return queueOrExecuteManualCommand({
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId: normalizedPayload.targetDeviceId,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlCommand: normalizedPayload.controlCommand,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandPayload: normalizedPayload.commandPayload,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    traceId: normalizedPayload.traceId,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    currentUser,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    requestMeta: {
      // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      transport: 'rest',
      // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      apiPath: '/api/v1/control/manual'
    }
  })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function offAlarm(payload, currentUser) {
  // 熄灯命令复用控制链路，但控制命令固定为 off_alarm。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const targetDeviceId = Number(payload.target_device_id ?? payload.device_id ?? payload.deviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!targetDeviceId) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'device_id is required')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return queueOrExecuteManualCommand({
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlCommand: 'off_alarm',
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandPayload: {},
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    traceId: payload.trace_id ?? payload.traceId ?? null,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    currentUser,
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    requestMeta: {
      // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      transport: 'rest',
      // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      apiPath: '/api/v1/control/off-alarm'
    }
  })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function getAutoModeStatus() {
  // 返回当前函数处理结果，供调用方继续使用。
  return controlModeService.getAutoModeState()
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function updateAutoMode(payload, currentUser) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.enabled === undefined) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'enabled is required')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalizedEnabled =
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    payload.enabled === true ||
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    payload.enabled === 1 ||
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    payload.enabled === '1' ||
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    payload.enabled === 'true'

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ...controlModeService.setAutoMode(normalizedEnabled),
    // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    operator: currentUser
      // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ? {
          // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          id: currentUser.id,
          // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          username: currentUser.username,
          // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          role: currentUser.role
        }
      // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      : null
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listCommands,
  // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  manualControl,
  // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  offAlarm,
  // 执行 command.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getAutoModeStatus,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateAutoMode
}
