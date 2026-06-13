// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { WebSocketServer, WebSocket } = require('ws')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { URL } = require('node:url')

// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('../config')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool } = require('../config/mysql')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceDao = require('../dao/device.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const telemetryDao = require('../dao/telemetry.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const commandDao = require('../dao/command.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const mqttService = require('./mqtt.service')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const ruleEngineService = require('./rule-engine.service')

/**
 * 文件作用：Packet Tracer WebSocket 网关，负责接收仿真设备遥测、状态和心跳消息。
 * 所属流程：设备接入 -> 数据采集 -> 平台落库 -> 规则判断 -> 控制反馈。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const deviceConnectionMap = new Map()

// 传感器设备类型与平台指标类型的对应关系，用于 PT 消息未显式携带 metric_type 时推断指标。
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const deviceMetricMap = {
  // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  temperature_sensor: 'temperature',
  // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  humidity_sensor: 'humidity',
  // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  particle_sensor: 'particle'
}

// 定义服务类，封装智能鸟舍相关业务能力。
class PtGatewayService {
  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  constructor() {
    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.wss = null
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  init(server) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.wss) {
      // 返回当前函数处理结果，供调用方继续使用。
      return this.wss
    }

    // WebSocketServer 复用 Express 的 HTTP Server，使 REST API 与 PT 设备连接共用同一端口。
    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.wss = new WebSocketServer({
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      server,
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      path: config.websocket.path
    })

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.wss.on('connection', (ws, req) => {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.handleConnection(ws, req)
    })

    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.log(`PT WebSocket gateway ready at ${config.websocket.path}`)
    // 返回当前函数处理结果，供调用方继续使用。
    return this.wss
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  getConnectionMap() {
    // 返回当前函数处理结果，供调用方继续使用。
    return deviceConnectionMap
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  getConnectionCount() {
    // 返回当前函数处理结果，供调用方继续使用。
    return deviceConnectionMap.size
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  getConnectedDeviceIds() {
    // 返回当前函数处理结果，供调用方继续使用。
    return Array.from(deviceConnectionMap.keys())
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  buildErrorResponse(message) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      error: message
    }
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  buildConnectionResponse(deviceId = null) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const payload = {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: 'connected'
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (deviceId !== null && deviceId !== undefined) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.device_id = Number(deviceId)
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return payload
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  sendJson(ws, payload) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      // 返回当前函数处理结果，供调用方继续使用。
      return false
    }

    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ws.send(JSON.stringify(payload))
    // 返回当前函数处理结果，供调用方继续使用。
    return true
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  sendText(ws, value) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      // 返回当前函数处理结果，供调用方继续使用。
      return false
    }

    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ws.send(String(value))
    // 返回当前函数处理结果，供调用方继续使用。
    return true
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  sendError(ws, message) {
    // 返回当前函数处理结果，供调用方继续使用。
    return this.sendJson(ws, this.buildErrorResponse(message))
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  inferMetricType(deviceType, message) {
    // 优先使用设备上报的指标类型，缺省时按设备档案中的设备类型推断。
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (message.metric_type) {
      // 返回当前函数处理结果，供调用方继续使用。
      return message.metric_type
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (message.payload?.metric_type) {
      // 返回当前函数处理结果，供调用方继续使用。
      return message.payload.metric_type
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return deviceMetricMap[deviceType] || null
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  normalizeTimestamp(timestamp) {
    // 上报时间为空时使用服务端当前时间；非法时间直接拒绝，避免写入不可用历史数据。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const date = timestamp ? new Date(timestamp) : new Date()
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (Number.isNaN(date.getTime())) {
      // 返回当前函数处理结果，供调用方继续使用。
      return null
    }
    // 返回当前函数处理结果，供调用方继续使用。
    return date
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  resolveStatusValue(message) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const statusValue = message.payload?.status ?? message.payload?.state ?? message.status ?? null

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (statusValue === undefined || statusValue === null || statusValue === '') {
      // 返回当前函数处理结果，供调用方继续使用。
      return null
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return String(statusValue)
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  resolveMessageDeviceId(message, ws) {
    // 返回当前函数处理结果，供调用方继续使用。
    return Number(message.device_id ?? message.deviceId ?? message.target_device_id ?? ws.deviceId)
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async registerConnection(deviceId, ws) {
    // 同一设备只保留最新连接，避免旧 PT 连接继续接收控制指令。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const key = String(deviceId)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const previous = deviceConnectionMap.get(key)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (previous && previous !== ws) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(previous, 'connection replaced')

      // 开始异常保护，避免设备、数据库或网络异常中断服务。
      try {
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        previous.close()
      // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
      } catch (error) {
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        previous.terminate()
      }
    }

    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ws.deviceId = Number(deviceId)
    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceConnectionMap.set(key, ws)

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await deviceDao.updateRuntimeByDeviceId(deviceId, {
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'online'
      })
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error(`[PT][connect] failed to mark device ${deviceId} online: ${error.message}`)
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async markDeviceOffline(deviceId, ws) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!deviceId) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const key = String(deviceId)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const current = deviceConnectionMap.get(key)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (current !== ws) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    deviceConnectionMap.delete(key)

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // WebSocket 断开即视为 PT 设备离线，前端实时状态会据此展示离线。
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await deviceDao.updateRuntimeByDeviceId(deviceId, {
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        status: 'offline'
      })
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(`[PT][disconnect] device ${deviceId} marked offline`)
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error(`[PT][disconnect] failed to mark device ${deviceId} offline: ${error.message}`)
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async handleTelemetry(ws, message) {
    /**
     * 处理 Packet Tracer 设备上报的遥测数据。
     * 主要流程：
     * 1. 校验设备编号和 payload.value；
     * 2. 查询设备档案确认设备存在；
     * 3. 推断或读取指标类型并校验时间戳；
     * 4. 写入遥测历史记录并更新设备最新状态；
     * 5. 触发规则引擎和 MQTT 转发。
     */
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const deviceId = Number(message.device_id)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!deviceId) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'device_id is required')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const device = await deviceDao.findByDeviceId(deviceId)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!device) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'device not found')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // payload.value 必须能转成数字，温度、湿度和粒子浓度都按数值进入规则引擎。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const rawValue = message.payload?.value
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const numericValue = Number(rawValue)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (rawValue === undefined || Number.isNaN(numericValue)) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'payload.value must be a number')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const metricType = this.inferMetricType(device.deviceType, message)
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!metricType) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'metric_type cannot be determined')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const recordTime = this.normalizeTimestamp(message.timestamp)
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!recordTime) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'timestamp is invalid')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const unit = message.payload?.unit || device.unit || null

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const connection = await pool.getConnection()

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await connection.beginTransaction()

      // 遥测历史和设备最新状态放在同一事务中，保证前端列表与历史数据一致。
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await telemetryDao.createTelemetryRecord(
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        {
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          deviceId,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          metricType,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          value: numericValue,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          unit,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          recordTime
        },
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        connection
      )

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await deviceDao.updateRuntimeByDeviceId(
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        deviceId,
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        {
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          status: 'online',
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          lastValue: String(rawValue),
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          unit,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          lastTime: recordTime
        },
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        connection
      )

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await connection.commit()
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.registerConnection(deviceId, ws)

      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        `[PT][telemetry] device=${deviceId} type=${metricType} value=${numericValue}${unit ? ` ${unit}` : ''}`
      )

      // 开始异常保护，避免设备、数据库或网络异常中断服务。
      try {
        // 规则引擎异常不能中断数据落库，避免设备上报数据丢失。
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await ruleEngineService.processTelemetry({
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          deviceId,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          metricType,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          value: numericValue,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          unit,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          recordTime
        })
      // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
      } catch (error) {
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.error(`[PT][rule-engine] failed for device ${deviceId}: ${error.message}`)
      }

      // 开始异常保护，避免设备、数据库或网络异常中断服务。
      try {
        // MQTT 转发用于对接外部消息系统，失败时只记录日志，不影响 PT 遥测接收。
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await mqttService.publishTelemetry({
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          deviceId,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          deviceName: device.deviceName,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          birdhouseNo: device.birdhouseNo,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          metricType,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          value: numericValue,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          unit,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          recordTime
        })
      // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
      } catch (error) {
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.error(`[MQTT][publish] failed for device ${deviceId}: ${error.message}`)
      }

      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendText(ws, numericValue)
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await connection.rollback()
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error(`[PT][telemetry] failed for device ${deviceId}: ${error.message}`)
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'telemetry failed')
    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    } finally {
      // 执行数据库操作，读取或写入智能鸟舍业务数据。
      connection.release()
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async handleStatus(ws, message) {
    // 执行器回传状态后，更新设备最新值并将最近一条 pending 控制日志标记为 success。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const deviceId = this.resolveMessageDeviceId(message, ws)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!deviceId) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'device_id is required')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const device = await deviceDao.findByDeviceId(deviceId)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!device) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'device not found')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const statusValue = this.resolveStatusValue(message)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!statusValue) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'payload.status or payload.state is required')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const statusTime = this.normalizeTimestamp(message.timestamp)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!statusTime) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'timestamp is invalid')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const connection = await pool.getConnection()

      // 开始异常保护，避免设备、数据库或网络异常中断服务。
      try {
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await connection.beginTransaction()

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await deviceDao.updateRuntimeByDeviceId(
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        deviceId,
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        {
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          status: 'online',
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          lastValue: statusValue,
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          lastTime: statusTime
        },
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        connection
      )

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await commandDao.updateLatestPendingControlLogByDeviceId(
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        deviceId,
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        {
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          executeResult: 'success',
          // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          executedAt: statusTime
        },
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        connection
      )

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await connection.commit()
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.registerConnection(deviceId, ws)

      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(`[PT][status] device=${deviceId} status=${statusValue}`)

      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendText(ws, statusValue)
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await connection.rollback()
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error(`[PT][status] failed for device ${deviceId}: ${error.message}`)
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'status failed')
    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    } finally {
      // 执行数据库操作，读取或写入智能鸟舍业务数据。
      connection.release()
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async handleHeartbeat(ws, message) {
    // 心跳用于刷新在线时间；如果携带状态值，也同步更新设备最新状态。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const deviceId = this.resolveMessageDeviceId(message, ws)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!deviceId) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'device_id is required')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const device = await deviceDao.findByDeviceId(deviceId)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!device) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'device not found')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const heartbeatTime = this.normalizeTimestamp(message.timestamp)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!heartbeatTime) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'timestamp is invalid')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const statusValue = this.resolveStatusValue(message)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const runtimePayload = {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      status: 'online',
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      lastTime: heartbeatTime
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (statusValue) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      runtimePayload.lastValue = statusValue
    }

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await deviceDao.updateRuntimeByDeviceId(deviceId, runtimePayload)
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.registerConnection(deviceId, ws)

      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(
        // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        `[PT][heartbeat] device=${deviceId}${statusValue ? ` status=${statusValue}` : ''}`
      )

      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendText(ws, statusValue || 'heartbeat')
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error(`[PT][heartbeat] failed for device ${deviceId}: ${error.message}`)
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'heartbeat failed')
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async handleMessage(ws, rawMessage) {
    // PT 网关只接受 JSON 消息，并通过 msg_type 区分遥测、状态和心跳。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    let message

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      message = JSON.parse(rawMessage.toString())
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'message must be valid JSON')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!message.msg_type) {
      // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.sendError(ws, 'msg_type is required')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (message.msg_type === 'telemetry') {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.handleTelemetry(ws, message)
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (message.msg_type === 'status') {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.handleStatus(ws, message)
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (message.msg_type === 'heartbeat') {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.handleHeartbeat(ws, message)
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 执行 pt-gateway.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.sendError(ws, 'unsupported msg_type')
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async handleConnection(ws, req) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const requestUrl = new URL(req.url, `http://${req.headers.host}`)
    const queryDeviceId = requestUrl.searchParams.get('device_id')
    const clientIp = req.socket.remoteAddress

    console.log(`[PT][connect] client=${clientIp} path=${requestUrl.pathname}`)

    if (queryDeviceId) {
      await this.registerConnection(queryDeviceId, ws)
    }

    this.sendJson(ws, this.buildConnectionResponse(queryDeviceId))

    ws.on('message', async (rawMessage) => {
      try {
        await this.handleMessage(ws, rawMessage)
      } catch (error) {
        console.error(`[PT][message] ${error.message}`)
        this.sendError(ws, 'internal gateway error')
      }
    })

    ws.on('close', async () => {
      await this.markDeviceOffline(ws.deviceId, ws)
    })

    ws.on('error', (error) => {
      console.error(`[PT][socket] ${error.message}`)
    })
  }

  async sendCommandToDevice(deviceId, commandMessage) {
    // 控制分发服务通过连接表找到目标 PT 执行器并发送命令。
    const ws = deviceConnectionMap.get(String(deviceId))

    if (!ws || ws.readyState !== WebSocket.OPEN) {
      return {
        delivered: false,
        reason: 'device offline'
      }
    }

    this.sendJson(ws, commandMessage)

    return {
      delivered: true,
      reason: 'sent'
    }
  }

  createDeviceCommandMessage(deviceId, command, payload = {}) {
    return {
      msg_type: 'command',
      device_id: Number(deviceId),
      timestamp: new Date().toISOString(),
      command,
      payload
    }
  }
}

module.exports = new PtGatewayService()
