// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool, query } = require('../config/mysql')

/**
 * 文件作用：遥测 DAO，只负责 telemetry_data 表的插入和历史查询。
 * 所属流程：设备上报 -> Service 校验 -> DAO 写入历史记录。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function createTelemetryRecord(payload, connection = pool) {
  // 写入单条传感器遥测数据，通常与设备最新状态更新放在同一个事务中。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [result] = await connection.execute(
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      INSERT INTO telemetry_data (
        device_id,
        metric_type,
        value,
        unit,
        record_time
      ) VALUES (?, ?, ?, ?, ?)
    `,
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [payload.deviceId, payload.metricType, payload.value, payload.unit || null, payload.recordTime]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return result.insertId
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listHistory(deviceId, filters = {}) {
  // 查询指定设备的历史遥测记录，用于设备详情页曲线和历史表格展示。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conditions = ['device_id = ?']
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = [deviceId]

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.metricType) {
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('metric_type = ?')
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(filters.metricType)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.startTime) {
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('record_time >= ?')
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(filters.startTime)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.endTime) {
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('record_time <= ?')
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(filters.endTime)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const limit = Math.min(Number(filters.limit) || 100, 500)

  // 返回当前函数处理结果，供调用方继续使用。
  return query(
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        id,
        device_id AS deviceId,
        metric_type AS metricType,
        value,
        unit,
        record_time AS recordTime,
        created_at AS createdAt
      FROM telemetry_data
      WHERE ${conditions.join(' AND ')}
      ORDER BY record_time DESC, id DESC
      LIMIT ${limit}
    `,
    // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params
  )
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  createTelemetryRecord,
  // 执行 telemetry.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listHistory
}
