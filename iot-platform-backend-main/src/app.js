// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
require('dotenv').config()
/**
 * 文件作用：后端服务入口，负责初始化 Express、HTTP Server、REST API、WebSocket、MQTT 与 RabbitMQ。
 * 所属流程：平台启动 -> 基础设施初始化 -> 设备接入 -> 数据采集与控制反馈。
 */
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const http = require('http')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const cors = require('cors')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const morgan = require('morgan')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { testDB } = require('./config/mysql')

// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('./config')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const amqpService = require('./config/rabbitmq')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const routes = require('./routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const errorHandler = require('./middlewares/error')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const amqpCommandConsumer = require('./services/amqp-command.consumer')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const mqttService = require('./services/mqtt.service')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const ptGatewayService = require('./services/pt-gateway.service')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { success, fail } = require('./utils/response')

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const app = express()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const server = http.createServer(app)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const allowedOrigins = config.corsOrigins && config.corsOrigins.length > 0 ? config.corsOrigins : ['*']

// 跨域中间件用于允许前端管理端访问后端 REST API，并保留登录鉴权所需的凭证配置。
// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.use(
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  cors({
    // 定义类方法，执行智能鸟舍系统中的对应业务动作。
    origin(origin, callback) {
      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
        callback(null, true)
        // 返回当前函数处理结果，供调用方继续使用。
        return
      }

      // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
      callback(new Error(`Origin ${origin} is not allowed by CORS`))
    },
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    credentials: true
  })
)
// JSON 与表单解析中间件用于统一读取登录、设备管理、控制指令等接口请求体。
// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.use(express.json())
// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.use(express.urlencoded({ extended: false }))
// 请求日志用于项目展示和调试阶段观察 REST API 调用情况。
// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.use(morgan('dev'))

// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.get('/', (req, res) => {
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  success(
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    res,
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    {
      // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
      name: config.appName,
      // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
      version: 'v1',
      // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
      message: 'Smart Birdhouse backend is running.',
      // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
      websocketPath: config.websocket.path
    },
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    'Service started successfully'
  )
})

// REST API 统一挂载到 /api，具体版本和业务模块由 routes 目录继续分发。
// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.use('/api', routes)

// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.use((req, res) => {
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  fail(res, 'Not Found', 404)
})

// 配置 Express 应用中间件或路由，支撑智能鸟舍后端服务。
app.use(errorHandler)
// PT 网关基于同一个 HTTP Server 创建 WebSocket 服务，便于 REST API 与设备连接共用端口。
// 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
ptGatewayService.init(server)
// MQTT 桥接在启动阶段初始化，用于向外部 Broker 发布遥测数据并接收控制主题消息。
// 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
mqttService.init()

// 声明变量，保存智能鸟舍业务流程中的中间数据。
let shuttingDown = false

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function initializeAmqp() {
  // RabbitMQ 在启动阶段准备交换机和队列，保证手动控制、自动规则控制可以可靠投递。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const status = await amqpService.init()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (status.connected) {
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.log(`[AMQP] foundation ready -> ${status.exchange}`)
    // 返回当前函数处理结果，供调用方继续使用。
    return status
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (config.amqp.required) {
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.error('[AMQP] required but unavailable, shutting down server startup')
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    server.close(() => process.exit(1))
    // 返回当前函数处理结果，供调用方继续使用。
    return status
  }

  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  console.warn('[AMQP] unavailable, backend is running in degraded mode')
  // 返回当前函数处理结果，供调用方继续使用。
  return status
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function shutdown(signal) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (shuttingDown) {
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  shuttingDown = true
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  console.log(`[APP] received ${signal}, closing AMQP infrastructure`)

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await amqpService.close()
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.error(`[AMQP] close failed: ${error.message}`)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const forceExitTimer = setTimeout(() => {
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    process.exit(0)
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  }, 3000)

  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  forceExitTimer.unref()

  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  server.close(() => {
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    process.exit(0)
  })
}

// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
server.listen(config.port, async () => {
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  console.log(`${config.appName} listening on port ${config.port}`)
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 启动后立即测试数据库连接，便于尽早发现 MySQL 配置或连接池异常。
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await testDB()
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (err) {
    // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.error('数据库连接失败：', err.message)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const amqpStatus = await initializeAmqp()

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (amqpStatus && (amqpStatus.connected || !config.amqp.required)) {
    // 命令消费者依赖 RabbitMQ 拓扑，基础设施可用或允许降级后再注册消费逻辑。
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await amqpCommandConsumer.init()
  }
})

// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
process.on('SIGINT', () => {
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  shutdown('SIGINT')
})

// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
process.on('SIGTERM', () => {
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  shutdown('SIGTERM')
})

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  app,
  // 执行 app.js 中的智能鸟舍业务代码，此处根据上下文推测。
  server
}
