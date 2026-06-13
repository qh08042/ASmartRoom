// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool } = require('../config/mysql')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceDao = require('../dao/device.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const commandDao = require('../dao/command.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlModeService = require('./control-mode.service')

/**
 * 文件作用：控制分发服务，统一校验执行器类型、生成 PT 命令、写入控制日志。
 * 所属流程：手动/自动/MQTT 控制 -> 命令标准化 -> WebSocket 下发 -> 日志记录。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const actuatorTypes = new Set(['air_conditioner', 'dehumidifier', 'humidifier', 'fan'])

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeCommandPayload(payload) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload === undefined || payload === null) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {}
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (typeof payload === 'string') {
    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 返回当前函数处理结果，供调用方继续使用。
      return JSON.parse(payload)
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {}
    }
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return payload
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function stringifyPayload(payload) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload === undefined || payload === null) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '{}'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (typeof payload === 'string') {
    // 返回当前函数处理结果，供调用方继续使用。
    return payload
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return JSON.stringify(payload)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeStateValue(value) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalized = String(value || '')
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    .trim()
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    .toLowerCase()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalized === 'cooling') return 'cool'
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalized === 'heating') return 'heat'
  // 返回当前函数处理结果，供调用方继续使用。
  return normalized
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeOutgoingCommand(device, controlCommand, commandPayloadObject) {
  // 只有空调、加湿器、除湿器和 FFU 风扇属于可控执行器，传感器不能接收控制命令。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalizedCommand = String(controlCommand || '')
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    .trim()
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    .toLowerCase()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!actuatorTypes.has(device.deviceType)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Target device is not a controllable actuator')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedCommand === 'off_alarm') {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      controlCommand: 'off_alarm',
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandPayload: {},
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      desiredState: device.lastValue || null
    }
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (device.deviceType === 'air_conditioner') {
    // 空调使用 heat/cool/off 状态，区别于风扇和加湿/除湿器的 on/off。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const state = normalizeStateValue(commandPayloadObject.state ?? commandPayloadObject.mode)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!['heat', 'cool', 'off'].includes(state)) {
      // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
      throw new AppError(400, 'Air conditioner state must be heat, cool or off')
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      controlCommand: 'set_state',
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandPayload: {
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        state
      },
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      desiredState: state
    }
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const state = normalizeStateValue(commandPayloadObject.state)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!['on', 'off'].includes(state)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Actuator state must be on or off')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlCommand: 'set_power',
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandPayload: {
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      state
    },
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    desiredState: state
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function executeDeviceCommand(options) {
  /**
   * 执行设备控制命令。
   * 主要流程：
   * 1. 校验目标设备和命令；
   * 2. 根据设备类型标准化命令载荷；
   * 3. 通过 PT 网关下发到执行器；
   * 4. 写入控制日志并更新设备在线状态。
   */
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const targetDeviceId = Number(options.targetDeviceId)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const source = options.source
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const controlCommand = options.controlCommand?.trim()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!targetDeviceId) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'targetDeviceId is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!source) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'source is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!controlCommand) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'controlCommand is required')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const device = await deviceDao.findByDeviceId(targetDeviceId)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'Target device not found')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const commandPayloadObject = normalizeCommandPayload(options.commandPayload)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalizedCommand = normalizeOutgoingCommand(device, controlCommand, commandPayloadObject)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const commandPayloadText = stringifyPayload(normalizedCommand.commandPayload)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const executedAt = options.executedAt ? new Date(options.executedAt) : new Date()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const operatorName = options.operatorName || null

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (source === 'auto' && normalizeStateValue(device.lastValue) === normalizeStateValue(normalizedCommand.desiredState)) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId,
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      operatorName,
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      desiredState: normalizedCommand.desiredState,
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      delivery: {
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        delivered: false,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'target already in desired state'
      },
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandMessage: null,
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      device,
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      log: {
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        executeResult: 'skipped'
      },
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      manualOverride: null
    }
  }

  // 延迟 require 避免与 PT 网关服务形成初始化阶段的循环依赖。
  // 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
  const ptGatewayService = require('./pt-gateway.service')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const ptMessage = ptGatewayService.createDeviceCommandMessage(
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId,
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    normalizedCommand.controlCommand,
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    normalizedCommand.commandPayload
  )
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const delivery = await ptGatewayService.sendCommandToDevice(targetDeviceId, ptMessage)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const executeResult = delivery.delivered ? 'pending' : 'failed'

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const connection = await pool.getConnection()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  let createdLog = null

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await connection.beginTransaction()

    // 控制日志与设备在线状态放入同一事务，便于前端控制中心看到一致结果。
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    createdLog = await commandDao.createControlLog(
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        birdhouseNo: device.birdhouseNo,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        source,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        controlCommand: normalizedCommand.controlCommand,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        commandPayload: commandPayloadText,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        executeResult,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        executedAt
      },
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      connection
    )

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (delivery.delivered) {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await deviceDao.updateRuntimeByDeviceId(
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        {
          // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          status: 'online'
        },
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        connection
      )
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    } else {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await deviceDao.updateRuntimeByDeviceId(
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        targetDeviceId,
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        {
          // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          status: 'offline'
        },
        // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        connection
      )
    }

    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await connection.commit()
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await connection.rollback()
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw error
  // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行数据库操作，读取或写入智能鸟舍业务数据。
    connection.release()
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (source === 'manual' && delivery.delivered) {
    // 人工控制成功后短时间覆盖自动规则，避免规则立即反向控制同一执行器。
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlModeService.markManualOverride(targetDeviceId)
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId,
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    operatorName,
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    desiredState: normalizedCommand.desiredState,
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    delivery,
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandMessage: ptMessage,
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    device: await deviceDao.findByDeviceId(targetDeviceId),
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    log: createdLog,
    // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    manualOverride:
      // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      source === 'manual' && delivery.delivered ? controlModeService.getManualOverrideInfo(targetDeviceId) : null
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 control-dispatch.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  executeDeviceCommand
}
