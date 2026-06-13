// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool, query } = require('../config/mysql')

/**
 * 文件作用：控制日志 DAO，只负责 control_logs 表的查询、写入和执行结果更新。
 * 所属流程：手动/自动控制 -> 写入控制日志 -> 设备回传状态后更新结果。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findControlLogById(id, connection = pool) {
  // 根据日志主键读取控制记录，供创建和更新后返回完整日志信息。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [rows] = await connection.execute(
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        id,
        target_device_id AS targetDeviceId,
        birdhouse_no AS birdhouseNo,
        source,
        control_command AS controlCommand,
        command_payload AS commandPayload,
        execute_result AS executeResult,
        executed_at AS executedAt
      FROM control_logs
      WHERE id = ?
      LIMIT 1
    `,
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [id]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listControlLogs(filters = {}) {
  // 查询控制记录列表，用于控制中心展示最近手动、自动和 MQTT 控制结果。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conditions = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.source) {
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('c.source = ?')
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(filters.source)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.birdhouseNo) {
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('c.birdhouse_no = ?')
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(filters.birdhouseNo))
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.targetDeviceId) {
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('c.target_device_id = ?')
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(filters.targetDeviceId))
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.executeResult) {
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('c.execute_result = ?')
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(filters.executeResult)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const limit = Math.min(Number(filters.limit) || 100, 500)

  // 返回当前函数处理结果，供调用方继续使用。
  return query(
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        c.id,
        c.target_device_id AS targetDeviceId,
        d.device_name AS targetDeviceName,
        d.device_type AS targetDeviceType,
        c.birdhouse_no AS birdhouseNo,
        c.source,
        c.control_command AS controlCommand,
        c.command_payload AS commandPayload,
        c.execute_result AS executeResult,
        c.executed_at AS executedAt
      FROM control_logs c
      LEFT JOIN devices d ON d.device_id = c.target_device_id
      ${whereClause}
      ORDER BY c.executed_at DESC, c.id DESC
      LIMIT ${limit}
    `,
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params
  )
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function createControlLog(payload, connection = pool) {
  // 写入控制日志，记录目标执行器、鸟舍、指令来源、指令内容和初始执行结果。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [result] = await connection.execute(
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      INSERT INTO control_logs (
        target_device_id,
        birdhouse_no,
        source,
        control_command,
        command_payload,
        execute_result,
        executed_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [
      // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.targetDeviceId,
      // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.birdhouseNo,
      // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.source,
      // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.controlCommand,
      // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.commandPayload,
      // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.executeResult,
      // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.executedAt
    ]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return findControlLogById(result.insertId, connection)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateLatestPendingControlLogByDeviceId(deviceId, payload, connection = pool) {
  // Packet Tracer 执行器回传状态后，更新该设备最新一条待确认控制日志。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [rows] = await connection.execute(
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT id
      FROM control_logs
      WHERE target_device_id = ?
        AND execute_result = 'pending'
      ORDER BY executed_at DESC, id DESC
      LIMIT 1
    `,
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [Number(deviceId)]
  )

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const targetLog = rows[0]

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!targetLog) {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }

  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await connection.execute(
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      UPDATE control_logs
      SET execute_result = ?,
          executed_at = ?
      WHERE id = ?
    `,
    // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [payload.executeResult, payload.executedAt, targetLog.id]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return findControlLogById(targetLog.id, connection)
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listControlLogs,
  // 执行 command.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  createControlLog,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateLatestPendingControlLogByDeviceId
}
