// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool, query } = require('../config/mysql')

/**
 * 文件作用：阈值 DAO，只负责 threshold_config 表的查询和更新。
 * 所属流程：规则配置查询 -> 管理员修改阈值 -> 规则引擎读取启用规则。
 */

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listThresholds(filters = {}) {
  // 查询阈值规则列表，metricType 和 isEnabled 用于规则引擎筛选当前指标的启用规则。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conditions = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const metricType = filters.metricType ?? filters.metric_type
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const isEnabled = filters.isEnabled ?? filters.is_enabled

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (metricType) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('metric_type = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(metricType)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (isEnabled !== undefined && isEnabled !== '') {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('is_enabled = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(isEnabled))
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  // 返回当前函数处理结果，供调用方继续使用。
  return query(
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        id,
        rule_code AS ruleCode,
        metric_type AS metricType,
        CASE metric_type
          WHEN 'temperature' THEN '温度'
          WHEN 'humidity' THEN '湿度'
          WHEN 'particle' THEN '粒子浓度'
          ELSE metric_type
        END AS metricName,
        turn_on_value AS turnOnValue,
        turn_off_value AS turnOffValue,
        target_device_type AS targetDeviceType,
        action_on AS actionOn,
        action_off AS actionOff,
        is_enabled AS isEnabled,
        CASE metric_type
          WHEN 'temperature' THEN '℃'
          WHEN 'humidity' THEN '%'
          WHEN 'particle' THEN 'ug/m3'
          ELSE ''
        END AS unit,
        remark,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM threshold_config
      ${whereClause}
      ORDER BY id ASC
    `,
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params
  )
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findById(id) {
  // 按主键查询单条阈值配置，用于编辑前校验配置是否存在。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        id,
        rule_code AS ruleCode,
        metric_type AS metricType,
        CASE metric_type
          WHEN 'temperature' THEN '温度'
          WHEN 'humidity' THEN '湿度'
          WHEN 'particle' THEN '粒子浓度'
          ELSE metric_type
        END AS metricName,
        turn_on_value AS turnOnValue,
        turn_off_value AS turnOffValue,
        target_device_type AS targetDeviceType,
        action_on AS actionOn,
        action_off AS actionOff,
        is_enabled AS isEnabled,
        CASE metric_type
          WHEN 'temperature' THEN '℃'
          WHEN 'humidity' THEN '%'
          WHEN 'particle' THEN 'ug/m3'
          ELSE ''
        END AS unit,
        remark,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM threshold_config
      WHERE id = ?
      LIMIT 1
    `,
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [id]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateById(id, payload) {
  // 动态更新管理员提交的阈值字段，不改变未提交的规则配置项。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const fields = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.ruleCode !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('rule_code = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.ruleCode)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.metricType !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('metric_type = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.metricType)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.turnOnValue !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('turn_on_value = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.turnOnValue)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.turnOffValue !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('turn_off_value = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.turnOffValue)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.targetDeviceType !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('target_device_type = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.targetDeviceType)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.actionOn !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('action_on = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.actionOn)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.actionOff !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('action_off = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.actionOff)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.isEnabled !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('is_enabled = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.isEnabled)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.remark !== undefined) {
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('remark = ?')
    // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.remark)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (fields.length === 0) {
    // 返回当前函数处理结果，供调用方继续使用。
    return findById(id)
  }

  // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  params.push(id)
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await pool.execute(`UPDATE threshold_config SET ${fields.join(', ')} WHERE id = ?`, params)
  // 返回当前函数处理结果，供调用方继续使用。
  return findById(id)
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listThresholds,
  // 执行 threshold.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  findById,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateById
}
