// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('../config')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const amqpService = require('../config/rabbitmq')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const controlDispatchService = require('./control-dispatch.service')

/**
 * 文件作用：RabbitMQ 控制命令消费者，将手动和自动控制消息转换为实际设备下发。
 * 所属流程：命令消息入队 -> 消费者解析 -> control-dispatch -> PT 网关。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
let initialized = false

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resolveDispatchSource(routingKey) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (routingKey === config.amqp.routingKeys.commandManual) {
    // 返回当前函数处理结果，供调用方继续使用。
    return 'manual'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (routingKey === config.amqp.routingKeys.commandAuto) {
    // 返回当前函数处理结果，供调用方继续使用。
    return 'auto'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function handleCommandMessage(payload, message) {
  // 根据路由键区分手动控制和自动控制，写入控制日志时保留对应来源。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const routingKey = message?.fields?.routingKey || null
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const dispatchSource = resolveDispatchSource(routingKey)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!dispatchSource) {
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.log(`[AMQP][command] ignored routingKey=${routingKey || 'unknown'}`)
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const taskId = payload.taskId || null
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const targetDeviceId = Number(payload.deviceId)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const controlCommand = String(payload.command || '').trim()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const commandPayload = payload.payload ?? {}
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const operatorName = payload.operator?.username || payload.operatorName || null

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!targetDeviceId || !controlCommand) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new Error('Command message is missing deviceId or command')
  }

  // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
  console.log(
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `[AMQP][command] consume routingKey=${routingKey} taskId=${taskId || 'n/a'} device=${targetDeviceId} command=${controlCommand}`
  )

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const result = await controlDispatchService.executeDeviceCommand({
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceId,
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    source: dispatchSource,
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    controlCommand,
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    commandPayload,
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    operatorName
  })

  // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
  console.log(
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `[AMQP][command] completed routingKey=${routingKey} taskId=${taskId || 'n/a'} device=${targetDeviceId} result=${result.log?.executeResult}`
  )
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function init() {
  // 服务启动后注册消费者，RabbitMQ 重连时基础设施层会恢复消费关系。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (initialized) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
      initialized: true,
      // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
      queueName: config.amqp.queues.command
    }
  }

  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await amqpService.registerConsumer('birdhouse-command-consumer', config.amqp.queues.command, handleCommandMessage, {
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    prefetch: 5,
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    requeueOnError: false
  })

  // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
  initialized = true

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    initialized: true,
    // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
    queueName: config.amqp.queues.command
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
  init,
  // 执行 amqp-command.consumer.js 中的智能鸟舍业务代码，此处根据上下文推测。
  handleCommandMessage
}
