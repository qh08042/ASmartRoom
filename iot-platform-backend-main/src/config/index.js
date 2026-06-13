// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
require('dotenv').config()

/**
 * 文件作用：集中读取智能鸟舍后端运行配置。
 * 所属流程：环境变量读取 -> 服务端口、鉴权、数据库、消息通道等基础配置注入。
 */
// 支持用逗号配置多个前端来源，便于本地开发地址和部署地址同时访问后端接口。
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const rawCorsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173'
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const corsOrigins = rawCorsOrigin
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  .split(',')
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  .map((item) => item.trim())
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  .filter(Boolean)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  appName: process.env.APP_NAME || 'Smart Birdhouse Backend',
  // Express HTTP 服务端口，REST API、Swagger 和 PT WebSocket 共享该服务入口。
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  port: Number(process.env.PORT || 3000),
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  corsOrigin: rawCorsOrigin,
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  corsOrigins,
  // JWT 密钥用于签发和校验登录态，生产环境应通过环境变量覆盖默认值。
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  jwtSecret: process.env.JWT_SECRET || 'smart-birdhouse-demo-secret',
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  mysql: {
    // MySQL 连接信息用于创建连接池，支撑多接口并发访问设备、遥测和报警数据。
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    host: process.env.MYSQL_HOST || process.env.DB_HOST || '127.0.0.1',
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    port: Number(process.env.MYSQL_PORT || process.env.DB_PORT || 3306),
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    user: process.env.MYSQL_USER || process.env.DB_USER || 'root',
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    password: process.env.MYSQL_PASSWORD || process.env.DB_PASSWORD || '',
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    database: process.env.MYSQL_DATABASE || process.env.DB_NAME || 'smart_birdhouse'
  },
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  mqtt: {
    // MQTT 用于和外部消息 Broker 交换遥测与控制消息，区别于 PT WebSocket 直连设备通道。
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    url: process.env.MQTT_URL || 'mqtt://127.0.0.1:1883',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    username: process.env.MQTT_USERNAME || '',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    password: process.env.MQTT_PASSWORD || '',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    clientId: process.env.MQTT_CLIENT_ID || 'smart-birdhouse-backend',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    publishTopic: process.env.MQTT_PUB_TOPIC || 'v1/tel',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    subscribeTopic: process.env.MQTT_SUB_TOPIC || 'v1/attr',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    reconnectPeriod: Number(process.env.MQTT_RECONNECT_PERIOD || 3000)
  },
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  amqp: {
    // RabbitMQ 用于异步排队控制指令和规则事件，避免控制链路直接阻塞 HTTP 请求。
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    url: process.env.RABBITMQ_URL || 'amqp://127.0.0.1:5672',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    exchange: process.env.RABBITMQ_EXCHANGE || 'birdhouse.exchange',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    required: (process.env.AMQP_REQUIRED || 'false') === 'true',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    reconnectDelayMs: Number(process.env.RABBITMQ_RECONNECT_DELAY_MS || 5000),
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    queues: {
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      command: process.env.RABBITMQ_COMMAND_QUEUE || 'birdhouse.command.queue',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      alarm: process.env.RABBITMQ_ALARM_QUEUE || 'birdhouse.alarm.queue',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      rule: process.env.RABBITMQ_RULE_QUEUE || 'birdhouse.rule.queue',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      telemetry: process.env.RABBITMQ_TELEMETRY_QUEUE || 'birdhouse.telemetry.queue'
    },
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    routingKeys: {
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandManual: 'birdhouse.command.manual',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandAuto: 'birdhouse.command.auto',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      commandMqtt: 'birdhouse.command.mqtt',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      telemetryIngested: 'birdhouse.telemetry.ingested',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      alarmRaised: 'birdhouse.alarm.raised',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      alarmResolved: 'birdhouse.alarm.resolved',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ruleTriggered: 'birdhouse.rule.triggered',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      ruleModeChanged: 'birdhouse.rule.mode.changed'
    }
  },
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  control: {
    // 自动模式开关和手动覆盖时间用于协调规则引擎与人工控制的优先级。
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    autoModeEnabled: (process.env.AUTO_MODE_ENABLED || 'true') !== 'false',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    manualOverrideSeconds: Number(process.env.MANUAL_OVERRIDE_SECONDS || 300)
  },
  // 设备离线判断窗口：超过该秒数未上报即在实时页面显示为离线或数据过期。
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  deviceOfflineSeconds: Number(process.env.DEVICE_OFFLINE_SECONDS || 300),
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  websocket: {
    // Packet Tracer 设备接入路径，必须与仿真设备 WebSocket 地址保持一致。
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path: process.env.WS_PATH || '/ws/device'
  }
}
