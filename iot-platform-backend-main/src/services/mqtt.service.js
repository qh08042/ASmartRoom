// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const mqtt = require('mqtt')

// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const mqttConfig = require('../config/mqtt')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlDispatchService = require('./control-dispatch.service')

/**
 * 文件作用：MQTT 桥接服务，负责遥测发布和外部控制消息订阅。
 * 所属流程：PT 遥测 -> MQTT 发布；MQTT 控制主题 -> 控制分发服务。
 */

// 定义服务类，封装智能鸟舍相关业务能力。
class MqttService {
  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  constructor() {
    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.client = null
    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.connected = false
    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.lastMessage = null
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  init() {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.client) {
      // 返回当前函数处理结果，供调用方继续使用。
      return this.client
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const options = {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      clientId: mqttConfig.clientId,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      reconnectPeriod: mqttConfig.reconnectPeriod
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (mqttConfig.username) {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      options.username = mqttConfig.username
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (mqttConfig.password) {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      options.password = mqttConfig.password
    }

    // MQTT 客户端在后端启动时初始化，断线后由 mqtt 库按配置自动重连。
    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.client = mqtt.connect(mqttConfig.url, options)

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.client.on('connect', () => {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.connected = true
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(`[MQTT] connected -> ${mqttConfig.url}`)
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.subscribeControlTopic()
    })

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.client.on('reconnect', () => {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log('[MQTT] reconnecting...')
    })

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.client.on('close', () => {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.connected = false
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log('[MQTT] connection closed')
    })

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.client.on('error', (error) => {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error(`[MQTT] ${error.message}`)
    })

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.client.on('message', async (topic, payloadBuffer) => {
      // 开始异常保护，避免设备、数据库或网络异常中断服务。
      try {
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await this.handleIncomingMessage(topic, payloadBuffer)
      // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
      } catch (error) {
        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.error(`[MQTT][message] ${error.message}`)
      }
    })

    // 返回当前函数处理结果，供调用方继续使用。
    return this.client
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  subscribeControlTopic() {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!this.client) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.client.subscribe(mqttConfig.subscribeTopic, (error) => {
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (error) {
        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.error(`[MQTT] subscribe failed -> ${mqttConfig.subscribeTopic}: ${error.message}`)
        // 返回当前函数处理结果，供调用方继续使用。
        return
      }

      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(`[MQTT] subscribed -> ${mqttConfig.subscribeTopic}`)
    })
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  getStatus() {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      connected: this.connected,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      brokerUrl: mqttConfig.url,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      clientId: mqttConfig.clientId,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      publishTopic: mqttConfig.publishTopic,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      subscribeTopic: mqttConfig.subscribeTopic,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      lastMessage: this.lastMessage
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async close() {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!this.client) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await new Promise((resolve) => {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.client.end(true, {}, resolve)
    })

    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.client = null
    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.connected = false
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async publishTelemetry(payload) {
    // 将 PT 网关已接收的遥测转换为标准 MQTT 消息，供外部平台或调试工具订阅。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const message = {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      msg_type: 'telemetry',
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      source: 'pt_gateway',
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      device_id: Number(payload.deviceId),
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      device_name: payload.deviceName || null,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouse_no: payload.birdhouseNo || null,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      metric_type: payload.metricType,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      timestamp: new Date(payload.recordTime || new Date()).toISOString(),
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload: {
        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        value: Number(payload.value),
        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        unit: payload.unit || null
      }
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!this.client || !this.connected) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        published: false,
        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        topic: mqttConfig.publishTopic,
        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'mqtt not connected'
      }
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return new Promise((resolve) => {
      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      this.client.publish(mqttConfig.publishTopic, JSON.stringify(message), (error) => {
        // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
        if (error) {
          // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          console.error(`[MQTT][publish] ${error.message}`)
          // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          resolve({
            // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
            published: false,
            // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
            topic: mqttConfig.publishTopic,
            // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
            reason: error.message
          })
          // 返回当前函数处理结果，供调用方继续使用。
          return
        }

        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.log(
          // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          `[MQTT][publish] topic=${mqttConfig.publishTopic} device=${message.device_id} metric=${message.metric_type}`
        )

        // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        resolve({
          // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          published: true,
          // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
          topic: mqttConfig.publishTopic
        })
      })
    })
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  normalizeControlMessage(message) {
    // 兼容 snake_case 与 camelCase 字段，统一成控制分发服务需要的格式。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const targetDeviceId = Number(message.device_id ?? message.deviceId ?? message.target_device_id)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const controlCommand = message.command || message.control_command
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const commandPayload = message.payload ?? message.command_payload ?? {}

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!targetDeviceId || !controlCommand) {
      // 返回当前函数处理结果，供调用方继续使用。
      return null
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      controlCommand: String(controlCommand).trim(),
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandPayload
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async handleIncomingMessage(topic, payloadBuffer) {
    // 只处理配置中的控制订阅主题，避免其他 MQTT 消息误触发鸟舍执行器。
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (topic !== mqttConfig.subscribeTopic) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    let message

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      message = JSON.parse(payloadBuffer.toString())
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error('[MQTT][control] message must be valid JSON')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const normalized = this.normalizeControlMessage(message)

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!normalized) {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error('[MQTT][control] device_id and command are required')
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await controlDispatchService.executeDeviceCommand({
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      targetDeviceId: normalized.targetDeviceId,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      source: 'mqtt',
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      controlCommand: normalized.controlCommand,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandPayload: normalized.commandPayload,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      operatorName: 'mqtt_bridge'
    })

    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.lastMessage = {
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      topic,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      receivedAt: new Date().toISOString(),
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceId: normalized.targetDeviceId,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      controlCommand: normalized.controlCommand,
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      delivery: result.delivery
    }

    // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.log(
      // 执行 mqtt.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
      `[MQTT][control] topic=${topic} device=${normalized.targetDeviceId} command=${normalized.controlCommand} result=${result.log?.executeResult}`
    )
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = new MqttService()
