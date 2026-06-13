// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool, query } = require('../config/mysql')

/**
 * 文件作用：设备 DAO，只负责 devices 表的 SQL 查询与更新。
 * 所属流程：Service 传入条件 -> DAO 访问数据库 -> 返回设备档案和运行状态。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const baseSelect = `
  SELECT
    d.id,
    d.device_id AS deviceId,
    d.device_name AS deviceName,
    d.device_type AS deviceType,
    d.birdhouse_no AS birdhouseNo,
    d.status,
    d.\`last_value\` AS lastValue,
    d.unit,
    d.last_time AS lastTime,
    d.created_at AS createdAt,
    d.updated_at AS updatedAt
  FROM \`devices\` d
`

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeFilters(filters = {}) {
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    keyword: typeof filters.keyword === 'string' ? filters.keyword.trim() : '',
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    deviceType: filters.deviceType ?? filters.device_type,
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: filters.birdhouseNo ?? filters.birdhouse_no,
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: filters.status ?? undefined
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listDevices(filters = {}) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const normalizedFilters = normalizeFilters(filters)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conditions = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.keyword) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('(d.device_name LIKE ? OR CAST(d.device_id AS CHAR) LIKE ?)')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(`%${normalizedFilters.keyword}%`, `%${normalizedFilters.keyword}%`)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.deviceType) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('d.device_type = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(normalizedFilters.deviceType)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.birdhouseNo) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('d.birdhouse_no = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(normalizedFilters.birdhouseNo))
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (normalizedFilters.status) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('d.status = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(normalizedFilters.status)
  }

  // 查询设备档案列表，用于设备管理页和仪表盘按鸟舍、类型、关键字展示设备。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
  // 返回当前函数处理结果，供调用方继续使用。
  return query(`${baseSelect} ${whereClause} ORDER BY d.device_id ASC`, params)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findByDeviceId(deviceId) {
  // 按设备编号查询单台设备档案，供遥测上报校验和控制目标校验使用。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(`${baseSelect} WHERE d.device_id = ? LIMIT 1`, [Number(deviceId)])
  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function createDevice(payload) {
  // 新建设备档案，不修改遥测数据和控制日志。
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await pool.execute(
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      INSERT INTO \`devices\` (
        \`device_id\`,
        \`device_name\`,
        \`device_type\`,
        \`birdhouse_no\`,
        \`status\`,
        \`last_value\`,
        \`unit\`,
        \`last_time\`
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.deviceId,
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.deviceName,
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.deviceType,
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.birdhouseNo,
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.status,
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.lastValue ?? null,
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.unit ?? null,
      // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
      payload.lastTime ?? null
    ]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return findByDeviceId(payload.deviceId)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateDeviceByDeviceId(currentDeviceId, payload) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const fields = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.deviceId !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`device_id` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.deviceId)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.deviceName !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`device_name` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.deviceName)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.deviceType !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`device_type` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.deviceType)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.birdhouseNo !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`birdhouse_no` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.birdhouseNo)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.status !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`status` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.status)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.lastValue !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`last_value` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.lastValue)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.unit !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`unit` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.unit)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.lastTime !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`last_time` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.lastTime)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (fields.length === 0) {
    // 返回当前函数处理结果，供调用方继续使用。
    return findByDeviceId(currentDeviceId)
  }

  // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  params.push(currentDeviceId)
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await pool.execute(`UPDATE \`devices\` SET ${fields.join(', ')} WHERE \`device_id\` = ?`, params)
  // 返回当前函数处理结果，供调用方继续使用。
  return findByDeviceId(payload.deviceId || currentDeviceId)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function deleteDeviceByDeviceId(deviceId) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [result] = await pool.execute('DELETE FROM `devices` WHERE `device_id` = ?', [Number(deviceId)])
  // 返回当前函数处理结果，供调用方继续使用。
  return result.affectedRows > 0
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findLatestStatus(deviceId) {
  // 查询设备档案并关联最新一条遥测记录，用于前端设备详情页展示最新运行状态。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        d.id,
        d.device_id AS deviceId,
        d.device_name AS deviceName,
        d.device_type AS deviceType,
        d.birdhouse_no AS birdhouseNo,
        d.status,
        d.\`last_value\` AS lastValue,
        d.unit,
        d.last_time AS lastTime,
        t.metric_type AS metricType,
        t.value AS telemetryValue,
        t.unit AS telemetryUnit,
        t.record_time AS recordTime
      FROM \`devices\` d
      LEFT JOIN \`telemetry_data\` t
        ON t.id = (
          SELECT td.id
          FROM \`telemetry_data\` td
          WHERE td.device_id = d.device_id
          ORDER BY td.record_time DESC, td.id DESC
          LIMIT 1
        )
      WHERE d.device_id = ?
      LIMIT 1
    `,
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [deviceId]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateRuntimeByDeviceId(deviceId, payload, connection = pool) {
  // 更新设备运行态字段，例如在线状态、最新值、单位和最后上报时间。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const fields = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.status !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`status` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.status)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.lastValue !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`last_value` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.lastValue)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.unit !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`unit` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.unit)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.lastTime !== undefined) {
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('`last_time` = ?')
    // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.lastTime)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (fields.length === 0) {
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  params.push(deviceId)
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await connection.execute(`UPDATE \`devices\` SET ${fields.join(', ')} WHERE \`device_id\` = ?`, params)
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listDevices,
  // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  findByDeviceId,
  // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  createDevice,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateDeviceByDeviceId,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  deleteDeviceByDeviceId,
  // 执行 device.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  findLatestStatus,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateRuntimeByDeviceId
}
