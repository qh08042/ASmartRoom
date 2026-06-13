// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const swaggerJsdoc = require('swagger-jsdoc')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const path = require('path')

/**
 * 文件作用：生成智能鸟舍 REST API 的 Swagger/OpenAPI 文档。
 * 所属流程：接口说明 -> 项目展示 -> 前后端联调。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const options = {
  // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
  definition: {
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    openapi: '3.0.0',
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    info: {
      // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
      title: 'Smart Birdhouse REST API',
      // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
      version: '1.0.0',
      // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
      description: 'REST API documentation for the smart birdhouse management backend.',
      
    },
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    servers: [
      // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        url: 'http://localhost:3000/api/v1',
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        description: 'Local smart birdhouse API server'
      }
    ],
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    components: {
      // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
      securitySchemes: {
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        bearerAuth: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'http',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          scheme: 'bearer',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          bearerFormat: 'JWT'
        }
      },
      // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
      schemas: {
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        User: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'object',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          properties: {
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            id: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            username: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            role: { type: 'string', enum: ['admin', 'user'] },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            nickname: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            status: { type: 'integer', enum: [0, 1] },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            createdAt: { type: 'string', format: 'date-time' },
            // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        Device: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'object',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          properties: {
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            id: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            deviceId: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            deviceName: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            deviceType: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            birdhouseNo: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            status: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            lastValue: { type: 'string', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            unit: { type: 'string', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            lastTime: { type: 'string', format: 'date-time', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            createdAt: { type: 'string', format: 'date-time' },
            // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        AlarmRecord: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'object',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          properties: {
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            id: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            deviceId: { type: 'integer', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            birdhouseNo: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            alarmType: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            currentValue: { type: 'number' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            thresholdValue: { type: 'number' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            level: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            suggestedAction: { type: 'string', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            status: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            alarmTime: { type: 'string', format: 'date-time' }
          }
        },
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ControlLog: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'object',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          properties: {
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            id: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            targetDeviceId: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            targetDeviceName: { type: 'string', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            targetDeviceType: { type: 'string', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            birdhouseNo: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            source: { type: 'string', enum: ['manual', 'auto', 'mqtt'] },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            controlCommand: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            commandPayload: { type: 'string', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            executeResult: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            executedAt: { type: 'string', format: 'date-time' }
          }
        },
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ThresholdRule: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'object',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          properties: {
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            id: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            ruleCode: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            metricType: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            turnOnValue: { type: 'number' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            turnOffValue: { type: 'number' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            targetDeviceType: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            actionOn: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            actionOff: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            isEnabled: { type: 'integer', enum: [0, 1] },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            remark: { type: 'string', nullable: true },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            createdAt: { type: 'string', format: 'date-time' },
            // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        TelemetryRecord: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'object',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          properties: {
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            id: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            deviceId: { type: 'integer' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            metricType: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            value: { type: 'number' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            unit: { type: 'string' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            recordTime: { type: 'string', format: 'date-time' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        ApiResponse: {
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'object',
          // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
          properties: {
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            code: { type: 'integer', example: 0 },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            message: { type: 'string', example: 'ok' },
            // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
            data: { type: 'object' }
          }
        }
      }
    },
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    security: [
      // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
        bearerAuth: []
      }
    ]
  },
  // 只扫描当前智能鸟舍项目实际启用的路由和业务文档，避免展示无关模块接口。
  // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
  apis: [
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/auth.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/dashboard.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/device.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/command.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/alarm.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/threshold.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/user.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../routes/v1/system.routes.js'),
    // 执行 swagger.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path.resolve(__dirname, '../docs/swagger/*.swagger.js')
  ]
}

const specs = swaggerJsdoc(options)
module.exports = specs
