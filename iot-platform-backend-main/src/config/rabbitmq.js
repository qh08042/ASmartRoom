// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const amqp = require('amqplib')

// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('./index')

/**
 * 文件作用：RabbitMQ 基础设施封装，负责交换机、队列、发布通道和消费通道管理。
 * 所属流程：控制请求 -> 消息排队 -> 控制下发；规则触发 -> 自动控制排队。
 */

// 定义服务类，封装智能鸟舍相关业务能力。
class RabbitMqInfrastructure {
  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  constructor() {
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.connection = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.publishChannel = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.consumeChannel = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.connected = false
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.initializing = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.shuttingDown = false
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.reconnectTimer = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.lastError = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.lastConnectedAt = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.consumers = new Map()
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  getTopology() {
    // 统一暴露智能鸟舍业务消息拓扑，便于系统状态接口或调试页面查看。
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      exchange: config.amqp.exchange,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      queues: config.amqp.queues,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      routingKeys: config.amqp.routingKeys
    }
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  getStatus() {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      connected: this.connected,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      required: config.amqp.required,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      url: config.amqp.url,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      exchange: config.amqp.exchange,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      queues: config.amqp.queues,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      lastConnectedAt: this.lastConnectedAt,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      lastError: this.lastError
    }
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  isAvailable() {
    // 返回当前函数处理结果，供调用方继续使用。
    return this.connected && this.publishChannel && this.consumeChannel
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async init() {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.isAvailable()) {
      // 返回当前函数处理结果，供调用方继续使用。
      return this.getStatus()
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.initializing) {
      // 返回当前函数处理结果，供调用方继续使用。
      return this.initializing
    }

    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.shuttingDown = false
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.initializing = this.connect()

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      return await this.initializing
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    } finally {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.initializing = null
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async connect() {
    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(`[AMQP] connecting -> ${config.amqp.url}`)

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      this.connection = await amqp.connect(config.amqp.url)
      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      this.connection.on('error', (error) => {
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        this.lastError = error.message
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.error(`[AMQP] connection error: ${error.message}`)
      })
      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      this.connection.on('close', () => {
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        this.handleDisconnect('connection closed')
      })

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      this.publishChannel = await this.connection.createChannel()
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      this.consumeChannel = await this.connection.createChannel()

      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      this.publishChannel.on('error', (error) => {
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        this.lastError = error.message
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.error(`[AMQP] publish channel error: ${error.message}`)
      })
      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      this.consumeChannel.on('error', (error) => {
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        this.lastError = error.message
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        console.error(`[AMQP] consume channel error: ${error.message}`)
      })

      // 发布和消费通道都声明同一套拓扑，确保服务重连后队列绑定仍然完整。
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.assertTopology(this.publishChannel)
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.assertTopology(this.consumeChannel)

      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.connected = true
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.lastError = null
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.lastConnectedAt = new Date().toISOString()

      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        `[AMQP] connected exchange=${config.amqp.exchange} queues=${Object.values(config.amqp.queues).join(', ')}`
      )

      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.restoreConsumers()

      // 返回当前函数处理结果，供调用方继续使用。
      return this.getStatus()
    // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
    } catch (error) {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.lastError = error.message
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.connected = false
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.error(`[AMQP] initialization failed: ${error.message}`)
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.safeCloseHandles()
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.cleanupHandles()
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.scheduleReconnect()
      // 返回当前函数处理结果，供调用方继续使用。
      return this.getStatus()
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async assertTopology(channel) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const topology = this.getTopology()

    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.assertExchange(topology.exchange, 'topic', {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      durable: true
    })

    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.assertQueue(topology.queues.command, { durable: true })
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.assertQueue(topology.queues.alarm, { durable: true })
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.assertQueue(topology.queues.rule, { durable: true })
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.assertQueue(topology.queues.telemetry, { durable: true })

    // 按业务前缀绑定路由键，将命令、报警、规则、遥测消息分发到对应队列。
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.bindQueue(topology.queues.command, topology.exchange, 'birdhouse.command.*')
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.bindQueue(topology.queues.alarm, topology.exchange, 'birdhouse.alarm.*')
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.bindQueue(topology.queues.rule, topology.exchange, 'birdhouse.rule.*')
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await channel.bindQueue(topology.queues.telemetry, topology.exchange, 'birdhouse.telemetry.*')
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  scheduleReconnect() {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.shuttingDown || this.reconnectTimer) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    this.reconnectTimer = setTimeout(async () => {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.reconnectTimer = null

      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (this.shuttingDown || this.isAvailable()) {
        // 返回当前函数处理结果，供调用方继续使用。
        return
      }

      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.log(`[AMQP] reconnecting in background -> ${config.amqp.url}`)
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.init()
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    }, config.amqp.reconnectDelayMs)
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  handleDisconnect(reason) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.shuttingDown) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.connected) {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      console.warn(`[AMQP] disconnected: ${reason}`)
    }

    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.connected = false
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.cleanupHandles()
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.scheduleReconnect()
  }

  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  cleanupHandles() {
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.publishChannel = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.consumeChannel = null
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.connection = null
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async safeCloseHandles() {
    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (this.consumeChannel) {
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await this.consumeChannel.close()
      }
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    } catch {}

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (this.publishChannel) {
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await this.publishChannel.close()
      }
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    } catch {}

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (this.connection) {
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await this.connection.close()
      }
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    } catch {}
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async publish(routingKey, payload, options = {}) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!this.isAvailable()) {
      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        published: false,
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        accepted: false,
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        routingKey,
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        exchange: config.amqp.exchange,
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        reason: 'amqp unavailable',
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        required: config.amqp.required
      }
    }

    // 消息体统一序列化为 JSON，便于控制消费者和后续展示工具解析。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const content = Buffer.from(JSON.stringify(payload))
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const publishOptions = {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      persistent: true,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      contentType: 'application/json',
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      timestamp: Date.now(),
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ...options
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const accepted = this.publishChannel.publish(config.amqp.exchange, routingKey, content, publishOptions)

    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.log(`[AMQP] published routingKey=${routingKey} accepted=${accepted}`)

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      published: true,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      accepted,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      routingKey,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      exchange: config.amqp.exchange
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async registerConsumer(name, queueName, handler, options = {}) {
    // 先登记消费者，RabbitMQ 断线重连后 restoreConsumers 会自动恢复消费关系。
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.consumers.set(name, {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      name,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      queueName,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      handler,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      options
    })

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.isAvailable()) {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.startConsumer(this.consumers.get(name))
    }

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      registered: true,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      name,
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      queueName
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async restoreConsumers() {
    // 遍历数据集合，逐项处理智能鸟舍相关记录。
    for (const consumer of this.consumers.values()) {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await this.startConsumer(consumer)
    }
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async startConsumer(consumer) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!this.consumeChannel) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const prefetch = Number(consumer.options.prefetch || 1)
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await this.consumeChannel.prefetch(prefetch)

    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await this.consumeChannel.consume(
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      consumer.queueName,
      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      async (message) => {
        // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
        if (!message) {
          // 返回当前函数处理结果，供调用方继续使用。
          return
        }

        // 开始异常保护，避免设备、数据库或网络异常中断服务。
        try {
          // 声明变量，保存智能鸟舍业务流程中的中间数据。
          const payload = JSON.parse(message.content.toString())
          // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
          await consumer.handler(payload, message)
          // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
          this.consumeChannel.ack(message)
        // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
        } catch (error) {
          // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
          this.lastError = error.message
          // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
          console.error(`[AMQP] consumer=${consumer.name} queue=${consumer.queueName} failed: ${error.message}`)

          // 默认消费失败后确认消息，避免同一条异常控制消息反复阻塞队列。
          // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
          if (consumer.options.requeueOnError) {
            // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
            this.consumeChannel.nack(message, false, true)
            // 返回当前函数处理结果，供调用方继续使用。
            return
          }

          // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
          this.consumeChannel.ack(message)
        }
      },
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
        noAck: false
      }
    )

    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.log(`[AMQP] consumer ready name=${consumer.name} queue=${consumer.queueName}`)
  }

  // 定义异步类方法，等待数据库、网络或设备相关操作完成。
  async close() {
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.shuttingDown = true

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (this.reconnectTimer) {
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      clearTimeout(this.reconnectTimer)
      // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
      this.reconnectTimer = null
    }

    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await this.safeCloseHandles()
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.connected = false
    // 执行 rabbitmq.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.cleanupHandles()
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = new RabbitMqInfrastructure()
