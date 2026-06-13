// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('./index')

/**
 * 文件作用：创建 MySQL 连接池并提供统一查询方法。
 * 所属流程：平台处理 -> 数据库存储 -> 前端查询展示。
 */
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const mysql = require('mysql2/promise')

// 使用连接池复用数据库连接，避免每次接口请求都重新建立 MySQL 连接带来的开销。
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const pool = mysql.createPool({
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  host: config.mysql.host,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  port: config.mysql.port,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  user: config.mysql.user,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  password: config.mysql.password,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  database: config.mysql.database,
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  waitForConnections: true,
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  connectionLimit: 10,
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  queueLimit: 0,
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  dateStrings: true
})

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function query(sql, params = []) {
  // DAO 层统一通过 query 执行只读或简单 SQL，复杂事务会直接传入 connection。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const [rows] = await pool.execute(sql, params)
  // 返回当前函数处理结果，供调用方继续使用。
  return rows
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function testDB() {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const connection = await pool.getConnection()

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 启动阶段 ping 数据库，用于快速确认智能鸟舍业务表所在数据库可访问。
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await connection.ping()
    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    console.log('MySQL connected')
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行数据库操作，读取或写入智能鸟舍业务数据。
    connection.release()
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  pool,
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  query,
  // 执行 mysql.js 中的智能鸟舍业务代码，此处根据上下文推测。
  testDB
}
