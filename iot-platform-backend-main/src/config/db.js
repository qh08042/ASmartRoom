// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const mysql = require('mysql2/promise')

/**
 * 文件作用：数据库配置兼容入口，最终复用 mysql.js 中的连接池。
 * 所属流程：历史模块兼容 -> 统一数据库访问。
 */
// 下方连接池保留历史写法，文件最终导出 mysql.js，避免项目中出现两套数据库访问实现。
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const pool = mysql.createPool({
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  host: process.env.DB_HOST || '127.0.0.1',
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  port: Number(process.env.DB_PORT || 3306),
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  user: process.env.DB_USER || 'root',
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  password: process.env.DB_PASSWORD || '',
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  database: process.env.DB_NAME || 'smart_birdhouse',
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  waitForConnections: true,
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  connectionLimit: 10,
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  queueLimit: 0
})

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function testDB() {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const conn = await pool.getConnection()
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await conn.ping()
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    console.log('MySQL 连接成功')
  // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 db.js 中的智能鸟舍业务代码，此处根据上下文推测。
    conn.release()
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function query(sql, params = []) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [rows] = await pool.execute(sql, params)
  // 返回当前函数处理结果，供调用方继续使用。
  return rows
}

// 实际对外导出统一的 MySQL 连接池实现。
// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = require('./mysql')
