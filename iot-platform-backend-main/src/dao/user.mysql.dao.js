// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { pool, query } = require('../config/mysql')

/**
 * 文件作用：用户 DAO，只负责 users 表访问和安全用户信息整理。
 * 所属流程：登录/用户管理 -> DAO 查询账号 -> Service 校验角色和绑定鸟舍。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const baseSelect = `
  SELECT
    id,
    username,
    role,
    nickname,
    status,
    birdhouse_no AS birdhouseNo,
    created_at AS createdAt,
    updated_at AS updatedAt
  FROM users
`

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function sanitizeUser(user) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!user) {
    // 返回当前函数处理结果，供调用方继续使用。
    return null
  }

  // 返回给前端和 token 的用户信息不包含密码字段。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const { password, ...safeUser } = user
  // 返回当前函数处理结果，供调用方继续使用。
  return safeUser
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findByUsername(username) {
  // 登录时需要读取密码字段进行校验，因此该查询不使用 baseSelect。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      SELECT
        id,
        username,
        password,
        role,
        nickname,
        status,
        birdhouse_no AS birdhouseNo,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM users
      WHERE username = ?
      LIMIT 1
    `,
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [username]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function findById(id) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const rows = await query(`${baseSelect} WHERE id = ? LIMIT 1`, [id])
  // 返回当前函数处理结果，供调用方继续使用。
  return rows[0] || null
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listUsers(filters = {}) {
  // 管理员用户管理页按关键字、角色、状态和绑定鸟舍筛选账号。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conditions = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.keyword) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('(username LIKE ? OR nickname LIKE ?)')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(`%${filters.keyword}%`, `%${filters.keyword}%`)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.role) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('role = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(filters.role)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.status !== undefined && filters.status !== '') {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('status = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(filters.status))
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (filters.birdhouseNo !== undefined && filters.birdhouseNo !== '') {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conditions.push('birdhouse_no = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(Number(filters.birdhouseNo))
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
  // 返回当前函数处理结果，供调用方继续使用。
  return query(`${baseSelect} ${whereClause} ORDER BY id DESC`, params)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function createUser(payload) {
  // 创建账号并记录角色与绑定鸟舍，普通用户后续按绑定鸟舍过滤数据。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [result] = await pool.execute(
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    `
      INSERT INTO users (username, password, role, nickname, status, birdhouse_no)
      VALUES (?, ?, ?, ?, ?, ?)
    `,
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    [payload.username, payload.password, payload.role, payload.nickname || null, payload.status, payload.birdhouseNo ?? null]
  )

  // 返回当前函数处理结果，供调用方继续使用。
  return findById(result.insertId)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateUser(id, payload) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const fields = []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const params = []

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.username !== undefined) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('username = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.username)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.password !== undefined) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('password = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.password)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.role !== undefined) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('role = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.role)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.nickname !== undefined) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('nickname = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.nickname || null)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.status !== undefined) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('status = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.status)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.birdhouseNo !== undefined) {
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    fields.push('birdhouse_no = ?')
    // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
    params.push(payload.birdhouseNo)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (fields.length === 0) {
    // 返回当前函数处理结果，供调用方继续使用。
    return findById(id)
  }

  // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  params.push(id)
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, params)
  // 返回当前函数处理结果，供调用方继续使用。
  return findById(id)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function deleteUser(id) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id])
  // 返回当前函数处理结果，供调用方继续使用。
  return result.affectedRows > 0
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  sanitizeUser,
  // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  findByUsername,
  // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  findById,
  // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listUsers,
  // 执行 user.mysql.dao.js 中的智能鸟舍业务代码，此处根据上下文推测。
  createUser,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateUser,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  deleteUser
}
