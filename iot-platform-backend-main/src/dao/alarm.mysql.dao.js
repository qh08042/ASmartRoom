// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool, query } = require('../config/mysql')

/**
 * 文件作用：报警 DAO，只负责 alarms 表的查询、创建和恢复状态更新。
 * 所属流程：规则引擎判断异常 -> DAO 写入报警 -> 前端报警页面查询。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeFilters(filters = {}) {
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: filters.birdhouseNo ?? filters.birdhouse_no,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    level: filters.level ?? undefined,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: filters.status ?? undefined,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    alarmType: filters.alarmType ?? filters.alarm_type,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    limit: Math.min(Number(filters.limit) || 100, 500)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listAlarms(filters = {}) {
  // 查询报警列表，支持按鸟舍、级别、状态和告警类型过滤。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalizedFilters = normalizeFilters(filters)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conditions = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.birdhouseNo) {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('a.birdhouse_no = ?')
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(normalizedFilters.birdhouseNo))
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.level) {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('a.level = ?')
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(normalizedFilters.level)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.status) {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('a.status = ?')
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(normalizedFilters.status)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.alarmType) {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('a.alarm_type = ?')
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(normalizedFilters.alarmType)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const { limit } = normalizedFilters

  // 返回当前函数处理结果，供调用方继续使用。
  return query(
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        a.id,
        a.device_id AS deviceId,
        a.birdhouse_no AS birdhouseNo,
        a.alarm_type AS alarmType,
        a.current_value AS currentValue,
        a.threshold_value AS thresholdValue,
        a.level,
        a.suggested_action AS suggestedAction,
        a.status,
        a.alarm_time AS alarmTime
      FROM \`alarms\` a
      ${whereClause}
      ORDER BY a.alarm_time DESC, a.id DESC
      LIMIT ${limit}
    `,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params
  )
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findActiveAlarm(filters = {}) {
  // 查询当前仍处于 active 状态的报警，避免同一异常反复生成重复告警。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conditions = ["a.status = 'active'"]
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.deviceId !== undefined && filters.deviceId !== null) {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('a.device_id = ?')
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(filters.deviceId))
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.birdhouseNo !== undefined && filters.birdhouseNo !== null) {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('a.birdhouse_no = ?')
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(filters.birdhouseNo))
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.alarmType) {
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('a.alarm_type = ?')
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(filters.alarmType)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        a.id,
        a.device_id AS deviceId,
        a.birdhouse_no AS birdhouseNo,
        a.alarm_type AS alarmType,
        a.current_value AS currentValue,
        a.threshold_value AS thresholdValue,
        a.level,
        a.suggested_action AS suggestedAction,
        a.status,
        a.alarm_time AS alarmTime
      FROM \`alarms\` a
      WHERE ${conditions.join(' AND ')}
      ORDER BY a.alarm_time DESC, a.id DESC
      LIMIT 1
    `,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function createAlarm(payload, connection = pool) {
  // 写入报警记录，记录触发设备、鸟舍、当前值、阈值和建议动作。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [result] = await connection.execute(
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      INSERT INTO \`alarms\` (
        \`device_id\`,
        \`birdhouse_no\`,
        \`alarm_type\`,
        \`current_value\`,
        \`threshold_value\`,
        \`level\`,
        \`suggested_action\`,
        \`status\`,
        \`alarm_time\`
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.deviceId || null,
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.birdhouseNo,
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.alarmType,
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.currentValue,
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.thresholdValue,
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.level,
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.suggestedAction || null,
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.status || 'active',
      // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.alarmTime
    ]
  )

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        a.id,
        a.device_id AS deviceId,
        a.birdhouse_no AS birdhouseNo,
        a.alarm_type AS alarmType,
        a.current_value AS currentValue,
        a.threshold_value AS thresholdValue,
        a.level,
        a.suggested_action AS suggestedAction,
        a.status,
        a.alarm_time AS alarmTime
      FROM \`alarms\` a
      WHERE a.id = ?
      LIMIT 1
    `,
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    [result.insertId]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function resolveAlarmById(id, connection = pool) {
  // 将活动告警标记为已恢复，保留历史记录用于展示和追溯。
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await connection.execute("UPDATE `alarms` SET `status` = 'resolved' WHERE `id` = ? AND `status` = 'active'", [id])

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        a.id,
        a.device_id AS deviceId,
        a.birdhouse_no AS birdhouseNo,
        a.alarm_type AS alarmType,
        a.current_value AS currentValue,
        a.threshold_value AS thresholdValue,
        a.level,
        a.suggested_action AS suggestedAction,
        a.status,
        a.alarm_time AS alarmTime
      FROM \`alarms\` a
      WHERE a.id = ?
      LIMIT 1
    `,
    // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [id]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listAlarms,
  // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  findActiveAlarm,
  // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  createAlarm,
  // 执行 alarm.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  resolveAlarmById
}
